// @ts-nocheck
// Обёртка над electron-store (§2.2, §2.3). Единственное место с доступом к диску.
// Логика вынесена в createStoreService, чтобы её можно было тестировать без Electron.
//
// Раздельное хранение: настройки/тема — stores.json (маленький), база промтов —
// отдельный promtova-state.json. Раньше всё лежало в одном файле: каждая запись
// темы переписывала ~90 МБ базы, а запись базы — нетронутые настройки.
// Миграция легаси: ключ promtova-state из stores.json при старте переносится
// в data-store и удаляется из старого файла (данные не теряются).

const STORE_KEYS = ['promtova-state', 'promtova-theme'];

/**
 * Чистая логика поверх инстансов electron-store. store — для темы/настроек,
 * dataStore — для базы (по умолчанию тот же store — совместимость тестов).
 * set принимает и JSON-строку (renderer createJSONStorage), и готовый объект
 * (object-level persist шлёт объект напрямую — сериализует main-процесс).
 */
const createStoreService = (store, dataStore = store) => {
  const pick = (key) => (key === 'promtova-state' ? dataStore : store);
  return {
    get(key) {
      if (!STORE_KEYS.includes(key)) return null;
      try {
        const value = pick(key).get(key);
        if (value === undefined || value === null) return null;
        return typeof value === 'string' ? value : JSON.stringify(value);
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
        return true;
      } catch (error) {
        console.error('[storeService] set failed', error);
        return false;
      }
    },

    remove(key) {
      if (!STORE_KEYS.includes(key)) return false;
      try {
        pick(key).delete(key);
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
  ipcMain.handle('stores:remove', (_event, key) => service.remove(key));
};

module.exports = { STORE_KEYS, createStoreService, createStore, registerStoreHandlers };
