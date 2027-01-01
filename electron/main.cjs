// @ts-nocheck
// Главный процесс Electron (§3.1, §3.2, §3.3).
// Загружает single-file сборку renderer (dist/index.html) и держит весь доступ к диску.

const path = require('path');
const { app, BrowserWindow, clipboard, dialog, session, ipcMain, shell, net } = require('electron');

const { createStore, registerStoreHandlers } = require('./storeService.cjs');
const { applyBuiltinCollections } = require('./builtinCollections.cjs');
const { registerFileHandlers } = require('./fileService.cjs');
const { registerUpdater } = require('./updater.cjs');

const DEV_SERVER_URL = 'http://localhost:5173';

// Имя приложения влияет на каталог userData: %APPDATA%\Promtova
app.setName('Promtova');
// AUMID должен совпадать с appId в package.json build — иначе Windows может
// показать на панели задач чужую/дефолтную иконку вместо нашей.
app.setAppUserModelId('com.neurocode.promtova');

/**
 * Единственный источник внешних подключений — шрифты Google.
 * 'unsafe-inline' обязателен: vite-plugin-singlefile инлайнит скрипт и стили
 * прямо в index.html, поэтому без него приложение не запустится.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data:",
  "connect-src 'self'",
].join('; ');

// --- single instance (§3.2) ---
const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
}

let mainWindow = null;

const buildInfo = () => ({
  version: app.getVersion(),
  dataPath: path.join(app.getPath('userData'), 'stores.json'),
});

/** GET текста через net модуля (main не ограничен CSP renderer'а). */
const fetchText = (url) =>
  new Promise((resolve, reject) => {
    const request = net.request(url);
    request.on('response', (response) => {
      let body = '';
      response.on('data', (chunk) => (body += chunk.toString()));
      response.on('end', () => {
        if (response.statusCode >= 200 && response.statusCode < 300) resolve(body);
        else reject(new Error(`HTTP ${response.statusCode}`));
      });
    });
    request.on('error', reject);
    request.end();
  });

const loadApp = async (win) => {
  if (!app.isPackaged) {
    try {
      await win.loadURL(DEV_SERVER_URL);
      return;
    } catch (error) {
      console.warn('[main] dev-сервер недоступен, грузим собранный index.html:', error.message);
    }
  }
  await win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
};

const createWindow = async () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 940,
    minHeight: 640,
    // Иконка окна = иконка на панели задач и в Alt-Tab (в пакете лежит рядом с electron/)
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    title: 'Промтовая',
    autoHideMenuBar: true,
    backgroundColor: '#0B0D10',
    show: false,
    webPreferences: {
      contextIsolation: true, // обязательно (§3.3)
      sandbox: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());

  await loadApp(mainWindow);

  if (!app.isPackaged) {
    // в dev оставляем возможность открыть инструменты разработчика
    mainWindow.webContents.on('before-input-event', (_event, input) => {
      if (input.type === 'keyDown' && input.key === 'F12') {
        mainWindow.webContents.toggleDevTools();
      }
    });
  }
};

app.on('second-instance', () => {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.focus();
});

app.whenReady().then(async () => {
  // --- CSP (§3.3) ---
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [CSP],
      },
    });
  });

  // --- IPC ---
  const store = createStore();
  // Встроенные публичные коллекции GitHub: доливаем недостающие один раз
  // на версию бандла ДО загрузки renderer, чтобы он сразу прочитал полную базу.
  const builtinResult = applyBuiltinCollections(store);
  if (!builtinResult.skipped) {
    console.log('[main] встроенные коллекции применены:', JSON.stringify(builtinResult));
  } else if (builtinResult.error) {
    console.error('[main] встроенные коллекции не применены:', builtinResult.error);
  }
  registerStoreHandlers(ipcMain, store);
  registerFileHandlers(ipcMain, dialog);

  ipcMain.on('app:getInfoSync', (event) => {
    event.returnValue = buildInfo();
  });
  ipcMain.handle('app:getInfo', () => buildInfo());

  // Открытие внешних ссылок в системном браузере, а не внутри окна приложения.
  ipcMain.handle('app:openExternal', (_event, url) => {
    if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return;
    return shell.openExternal(url);
  });

  // Нативный буфер обмена: renderer в file:// контексте не может полагаться
  // на navigator.clipboard/execCommand — копирование команд и промтов идёт сюда.
  ipcMain.handle('clipboard:writeText', (_event, text) => {
    clipboard.writeText(typeof text === 'string' ? text : String(text ?? ''));
    return true;
  });

  // Произвольный текстовый файл репозитория (коллекции промтов «Склада»):
  // allowlist — только raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>.
  ipcMain.handle('github:fetchText', async (_event, url) => {
    try {
      const u = new URL(String(url));
      const segs = u.pathname.split('/').filter(Boolean);
      const allowed =
        u.protocol === 'https:' &&
        u.hostname === 'raw.githubusercontent.com' &&
        segs.length >= 4 &&
        !segs.includes('..');
      if (!allowed) return { ok: false, error: 'Недопустимый URL' };
      const text = await fetchText(u.toString());
      return { ok: true, text };
    } catch (error) {
      return { ok: false, error: (error && error.message) || String(error) };
    }
  });

  // GitHub API (дерево репозитория для tree-синка коллекций): только /repos/*,
  // хост фиксирован на api.github.com, путь от renderer не может увести наружу.
  ipcMain.handle('github:apiGet', async (_event, path) => {
    try {
      const p = String(path || '');
      if (!p.startsWith('/repos/') || p.includes('..') || p.includes('://')) {
        return { ok: false, error: 'Недопустимый путь API' };
      }
      const text = await fetchText(`https://api.github.com${p}`);
      return { ok: true, text };
    } catch (error) {
      return { ok: false, error: (error && error.message) || String(error) };
    }
  });

  // Каталог промтов из репозитория. Скачиваем в main-процессе: renderer не может
  // fetch за пределы CSP ('connect-src self'), а main не ограничен.
  ipcMain.handle('catalog:fetch', async () => {
    const url =
      'https://raw.githubusercontent.com/dev-aitechpro/promtova/main/community-prompts.json';
    try {
      const text = await fetchText(url);
      return { ok: true, text };
    } catch (error) {
      return { ok: false, error: (error && error.message) || String(error) };
    }
  });

  // README репозитория для «Склада полезностей» — та же причина (CSP):
  // renderer-fetch на raw.githubusercontent.com в Electron заблокирован.
  // Allowlist жёсткий: только raw.githubusercontent.com/<owner>/<repo>/<branch>/README.md
  ipcMain.handle('github:fetchReadme', async (_event, url) => {
    try {
      const u = new URL(String(url));
      const allowed =
        u.protocol === 'https:' &&
        u.hostname === 'raw.githubusercontent.com' &&
        /^\/[^/]+\/[^/]+\/[^/]+\/README\.md$/i.test(u.pathname);
      if (!allowed) return { ok: false, error: 'Недопустимый URL README' };
      const text = await fetchText(u.toString());
      return { ok: true, text };
    } catch (error) {
      return { ok: false, error: (error && error.message) || String(error) };
    }
  });

  await createWindow();
  if (mainWindow) registerUpdater(mainWindow, { ipcMain, app });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
