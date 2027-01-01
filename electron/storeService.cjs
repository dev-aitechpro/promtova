// @ts-nocheck
// Обёртка над electron-store (§2.2, §2.3). Единственное место с доступом к диску.
// Логика вынесена в createStoreService, чтобы её можно было тестировать без Electron.
//
// Раздельное хранение: настройки/тема — stores.json (маленький), база промтов —
// отдельный promtova-state.json. Раньше всё лежало в одном файле: каждая запись
// темы переписывала ~90 МБ базы, а запись базы — нетронутые настройки.
// Миграция легаси: ключ promtova-state из stores.json при старте переносится
// в data-store и удаляется из старого файла (данные не теряются).
//
// Инкрементальный патч (stores:patch): renderer присылает только изменённые
// верхнеуровневые поля/элементы массивов (по id), main применяет их к своему
// кэшу состояния и пишет файл. Это убирает structured clone всей базы на 89 МБ
// из renderer-процесса при каждом сохранении.

const STORE_KEYS = ['promtova-state', 'promtova-theme'];

const normalizeValue = (raw) => {
  if (raw === undefined || raw === null) return null;
  return typeof raw === 'string' ? JSON.parse(raw) : raw;
};

const idOf = (item) =>
  item && typeof item === 'object' && typeof item.id === 'string' && item.id.length > 0
    ? item.id
    : null;

/**
 * Применяет инкрементальный патч renderer к текущему значению { state, version }.
 * Патч: { __promtovaPatch: 1, version, set: {...}, arrays: { key: { order?, upserts?, removed?, full? } } }.
 */
const applyPatch = (current, patch) => {
  const cur = normalizeValue(current);
  if (!cur || typeof cur !== 'object' || !cur.state || typeof cur.state !== 'object') return null;
  if (!patch || typeof patch !== 'object' || patch.__promtovaPatch !== 1) return null;
  const state = { ...cur.state };
  if (patch.set && typeof patch.set === 'object') {
    for (const [key, value] of Object.entries(patch.set)) state[key] = value;
  }
  if (patch.arrays && typeof patch.arrays === 'object') {
    for (const [key, ap] of Object.entries(patch.arrays)) {
      if (!ap || typeof ap !== 'object') continue;
      if (Array.isArray(ap.full)) {
        state[key] = ap.full;
        continue;
      }
      const old = Array.isArray(cur.state[key]) ? cur.state[key] : [];
      const removed = new Set(Array.isArray(ap.removed) ? ap.removed : []);
      const upserts = new Map();
      const extra = [];
      if (Array.isArray(ap.upserts)) {
        for (const item of ap.upserts) {
          const id = idOf(item);
          if (id) upserts.set(id, item);
          else extra.push(item);
        }
      }
      if (Array.isArray(ap.order)) {
        // Полный порядок id (добавления/удаления/перестановки): собираем по id.
        const byId = new Map();
        for (const item of old) {
          const id = idOf(item);
          if (id) byId.set(id, item);
        }
        for (const id of removed) byId.delete(id);
        for (const [id, item] of upserts) byId.set(id, item);
        const out = [];
        for (const id of ap.order) {
          if (byId.has(id)) {
            out.push(byId.get(id));
            byId.delete(id);
          }
        }
        state[key] = out;
      } else {
        // Без смены порядка: заменяем/удаляем элементы на месте, новые — в конец.
        const out = [];
        const replaced = new Set();
        for (const item of old) {
          const id = idOf(item);
          if (!id) {
            out.push(item);
            continue;
          }
          if (removed.has(id)) continue;
          if (upserts.has(id)) {
            out.push(upserts.get(id));
            replaced.add(id);
          } else {
            out.push(item);
          }
        }
        for (const [id, item] of upserts) {
          if (!replaced.has(id) && !removed.has(id)) out.push(item);
        }
        for (const item of extra) out.push(item);
        state[key] = out;
      }
    }
  }
  return {
    ...cur,
    version: typeof patch.version === 'number' ? patch.version : cur.version,
    state,
  };
};

/**
 * Чистая логика поверх инстансов electron-store. store — для темы/настроек,
 * dataStore — для базы (по умолчанию тот же store — совместимость тестов).
 * set принимает и JSON-строку (renderer createJSONStorage), и готовый объект
 * (object-level persist шлёт объект напрямую — сериализует main-процесс).
 */
const createStoreService = (store, dataStore = store) => {
  const pick = (key) => (key === 'promtova-state' ? dataStore : store);
  // Кэш состояния в памяти main: патчи применяются без чтения/парсинга файла.
  const cache = new Map();
  const load = (key) => {
    if (cache.has(key)) return cache.get(key);
    const raw = pick(key).get(key);
    if (raw === undefined || raw === null) return null;
    const value = normalizeValue(raw);
    cache.set(key, value);
    return value;
  };
  return {
    get(key) {
      if (!STORE_KEYS.includes(key)) return null;
      try {
        const raw = pick(key).get(key);
        if (raw === undefined || raw === null) return null;
        if (!cache.has(key)) cache.set(key, normalizeValue(raw));
        return typeof raw === 'string' ? raw : JSON.stringify(raw);
      } catch (error) {
        console.error('[storeService] get failed', error);
        return null; // повреждённый JSON воспринимаем как отсутствие данных
      }
    },

    set(key, value) {
      if (!STORE_KEYS.includes(key)) return false;
      try {
        const parsed = typeof value === 'string' ? JSON.parse(value) : value;
        pick(key).set(key, parsed);
        cache.set(key, parsed);
        return true;
      } catch (error) {
        console.error('[storeService] set failed', error);
        return false;
      }
    },

    patch(key, patchValue) {
      if (!STORE_KEYS.includes(key)) return false;
      try {
        const current = load(key);
        if (!current) return false;
        const next = applyPatch(current, patchValue);
        if (!next) return false;
        pick(key).set(key, next);
        cache.set(key, next);
        return true;
      } catch (error) {
        console.error('[storeService] patch failed', error);
        return false;
      }
    },

    remove(key) {
      if (!STORE_KEYS.includes(key)) return false;
      try {
        pick(key).delete(key);
        cache.delete(key);
        return true;
      } catch (error) {
        console.error('[storeService] remove failed', error);
        return false;
      }
    },
  };
};

/** electron-store создаётся лениво — модуль можно импортировать в тестах. */
const createStore = () => {
  const Store = require('electron-store');
  // stores.json — тема/настройки; promtova-state.json — база промтов (отдельный файл)
  const mainStore = new Store({ name: 'stores' });
  const dataStore = new Store({ name: 'promtova-state' });
  try {
    const legacy = mainStore.get('promtova-state');
    if (legacy !== undefined && legacy !== null && dataStore.get('promtova-state') === undefined) {
      dataStore.set('promtova-state', legacy);
      mainStore.delete('promtova-state');
    }
  } catch (error) {
    console.error('[storeService] migration to split storage failed', error);
  }
  return { store: mainStore, dataStore };
};

const registerStoreHandlers = (ipcMain, store) => {
  // Поддержка обоих вызовов: createStore() → {store, dataStore}; старый одиночный стор.
  const service =
    store && typeof store === 'object' && 'dataStore' in store
      ? createStoreService(store.store, store.dataStore)
      : createStoreService(store);
  ipcMain.handle('stores:get', (_event, key) => service.get(key));
  ipcMain.handle('stores:set', (_event, key, value) => service.set(key, value));
  ipcMain.handle('stores:patch', (_event, key, patch) => service.patch(key, patch));
  ipcMain.handle('stores:remove', (_event, key) => service.remove(key));
};

module.exports = { STORE_KEYS, createStoreService, createStore, registerStoreHandlers, applyPatch };
