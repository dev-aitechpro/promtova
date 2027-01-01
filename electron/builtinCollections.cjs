// @ts-nocheck
// Встроенные публичные коллекции GitHub для desktop-версии.
//
// В релиз кладётся сжатый бандл electron/data/collections.vN.json.br:
// только промты папки «Коллекции GitHub» и реестр источников (без личных
// промтов/папок пользователя). При старте main-процесс один раз (по маркеру
// в stores.json) доливает недостающие коллекции в promtova-state.json:
//   - существующие промты, папки и источники пользователя не перезаписываются;
//   - дедупликация промтов — по source.sourceId + source.externalId;
//   - пропущенные источники добавляются по id;
//   - папка «Коллекции GitHub» создаётся, только если её нет.
// Для чистой установки создаётся стартовое состояние с коллекциями; остальные
// поля (папки по умолчанию, «Склад») renderer добирает из своих seed-данных.

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { randomUUID } = require('crypto');

const COLLECTIONS_FOLDER = 'Коллекции GitHub';
const BUNDLE_VERSION = 1;
const MARKER_KEY = 'builtin-collections-version';
// Должна совпадать с version в persist-конфиге usePromtovaStore.
const PERSIST_VERSION = 9;
const DEFAULT_BUNDLE_PATH = path.join(
  __dirname,
  'data',
  `collections.v${BUNDLE_VERSION}.json.br`,
);

const sourceKey = (source) =>
  source && source.sourceId && source.externalId
    ? `${source.sourceId}\u0000${source.externalId}`
    : null;

const cloneItem = (item) => ({ ...item });

const loadBuiltinBundle = (bundlePath = DEFAULT_BUNDLE_PATH) => {
  const compressed = fs.readFileSync(bundlePath);
  const json = zlib.brotliDecompressSync(compressed).toString('utf8');
  const bundle = JSON.parse(json);
  if (
    !bundle ||
    bundle.version !== BUNDLE_VERSION ||
    !Array.isArray(bundle.prompts) ||
    !Array.isArray(bundle.sources)
  ) {
    throw new Error('Повреждён встроенный бандл коллекций');
  }
  return bundle;
};

/**
 * Чистая функция слияния бандла с сохранённым состоянием { state, version }.
 * Возвращает новое состояние и счётчики добавленного; вход не мутирует.
 */
const mergeBuiltinData = (persisted, bundle) => {
  const bundlePrompts = Array.isArray(bundle.prompts) ? bundle.prompts : [];
  const bundleSources = Array.isArray(bundle.sources) ? bundle.sources : [];
  const bundleFolder = bundle.folder || {
    id: 'folder-github-collections',
    name: COLLECTIONS_FOLDER,
    parent: null,
    children: [],
    icon: 'Globe',
    color: '#FF6B35',
    order: 4,
  };

  if (
    !persisted ||
    typeof persisted !== 'object' ||
    !persisted.state ||
    typeof persisted.state !== 'object'
  ) {
    // Чистая установка: коллекции + источники + дефолтные папки/демо-промты
    // из fresh-секции бандла; «Склад» и настройки renderer берёт из seed-стора.
    const fresh = bundle.fresh && typeof bundle.fresh === 'object' ? bundle.fresh : {};
    const freshPrompts = Array.isArray(fresh.prompts) ? fresh.prompts : [];
    const freshFolders =
      Array.isArray(fresh.folders) && fresh.folders.length
        ? fresh.folders
        : [
            {
              ...bundleFolder,
              id: bundleFolder.id || 'folder-github-collections',
              name: COLLECTIONS_FOLDER,
              parent: null,
              children: [],
              order: 0,
            },
          ];
    return {
      changed: true,
      fresh: true,
      addedPrompts: bundlePrompts.length,
      addedSources: bundleSources.length,
      addedFolder: 0,
      persisted: {
        state: {
          prompts: [...freshPrompts.map(cloneItem), ...bundlePrompts.map(cloneItem)],
          folders: freshFolders.map((f) => ({
            ...f,
            children: Array.isArray(f.children) ? [...f.children] : [],
          })),
          promptSources: bundleSources.map(cloneItem),
        },
        version: PERSIST_VERSION,
      },
    };
  }

  const cur = persisted.state;
  const next = { ...cur };
  let changed = false;
  let addedPrompts = 0;
  let addedSources = 0;
  let addedFolder = 0;

  // --- Промты: только недостающие по sourceId + externalId ---
  const existingPrompts = Array.isArray(cur.prompts) ? cur.prompts : [];
  const keys = new Set();
  const ids = new Set();
  for (const p of existingPrompts) {
    if (!p || typeof p !== 'object') continue;
    if (typeof p.id === 'string' && p.id) ids.add(p.id);
    const key = sourceKey(p.source);
    if (key) keys.add(key);
  }
  const missingPrompts = [];
  for (const p of bundlePrompts) {
    if (!p || typeof p !== 'object' || !sourceKey(p.source)) continue;
    const key = sourceKey(p.source);
    if (keys.has(key)) continue;
    const copy = cloneItem(p);
    if (!copy.id || ids.has(copy.id)) copy.id = randomUUID();
    keys.add(key);
    ids.add(copy.id);
    missingPrompts.push(copy);
  }
  if (missingPrompts.length) {
    next.prompts = [...existingPrompts, ...missingPrompts];
    changed = true;
    addedPrompts = missingPrompts.length;
  }

  // --- Источники: добавляем отсутствующие по id, существующие не трогаем ---
  const existingSources = Array.isArray(cur.promptSources) ? cur.promptSources : [];
  const sourceIds = new Set(
    existingSources
      .filter((s) => s && typeof s === 'object' && typeof s.id === 'string')
      .map((s) => s.id),
  );
  const missingSources = [];
  for (const s of bundleSources) {
    if (!s || typeof s !== 'object' || typeof s.id !== 'string' || !s.id) continue;
    if (sourceIds.has(s.id)) continue;
    sourceIds.add(s.id);
    missingSources.push(cloneItem(s));
  }
  if (missingSources.length) {
    next.promptSources = [...existingSources, ...missingSources];
    changed = true;
    addedSources = missingSources.length;
  }

  // --- Папка коллекций: создаём, только если её нет ни по id, ни по имени ---
  const folders = Array.isArray(cur.folders) ? cur.folders : [];
  const hasFolder = folders.some(
    (f) => f && typeof f === 'object' && (f.name === COLLECTIONS_FOLDER || f.id === bundleFolder.id),
  );
  if (!hasFolder) {
    next.folders = [
      ...folders,
      {
        ...bundleFolder,
        id: bundleFolder.id || 'folder-github-collections',
        name: COLLECTIONS_FOLDER,
        parent: null,
        children: [],
        order: folders.length,
      },
    ];
    changed = true;
    addedFolder = 1;
  }

  return {
    changed,
    fresh: false,
    addedPrompts,
    addedSources,
    addedFolder,
    persisted: changed ? { ...persisted, state: next } : persisted,
  };
};

/**
 * Применяет встроенный бандл к electron-store хранилищу один раз на версию.
 * store — либо { store, dataStore } из createStore(), либо сам экземпляр store.
 */
const applyBuiltinCollections = (store, options = {}) => {
  try {
    const mainStore = store && 'dataStore' in store ? store.store : store;
    const dataStore = store && 'dataStore' in store ? store.dataStore : store;
    if (!mainStore || !dataStore || typeof mainStore.get !== 'function') {
      return { skipped: true, error: 'Хранилище недоступно' };
    }
    const markerKey = options.markerKey || MARKER_KEY;
    const targetVersion = options.version ?? BUNDLE_VERSION;
    const marker = mainStore.get(markerKey);
    if (typeof marker === 'number' && marker >= targetVersion) {
      return { skipped: true };
    }

    const bundle = options.bundle || loadBuiltinBundle(options.bundlePath);
    if (!bundle || bundle.version !== targetVersion) {
      throw new Error(
        `Версия бандла ${bundle && bundle.version} не совпадает с ожидаемой ${targetVersion}`,
      );
    }

    let persisted = dataStore.get('promtova-state');
    if (typeof persisted === 'string') {
      try {
        persisted = JSON.parse(persisted);
      } catch {
        persisted = null;
      }
    }
    if (persisted === undefined || persisted === null) persisted = null;

    const merged = mergeBuiltinData(persisted, bundle);
    if (merged.changed) dataStore.set('promtova-state', merged.persisted);
    mainStore.set(markerKey, targetVersion);

    return {
      skipped: false,
      fresh: merged.fresh,
      wrote: merged.changed,
      addedPrompts: merged.addedPrompts,
      addedSources: merged.addedSources,
      addedFolder: merged.addedFolder,
    };
  } catch (error) {
    console.error('[builtinCollections] не удалось применить встроенные коллекции:', error);
    return { skipped: true, error: (error && error.message) || String(error) };
  }
};

module.exports = {
  COLLECTIONS_FOLDER,
  BUNDLE_VERSION,
  MARKER_KEY,
  PERSIST_VERSION,
  DEFAULT_BUNDLE_PATH,
  loadBuiltinBundle,
  mergeBuiltinData,
  applyBuiltinCollections,
};
