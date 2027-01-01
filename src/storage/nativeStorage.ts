// Нативное хранилище (§2.1, §2.4).
// В Electron значения уходят в main-процесс через preload-мост и попадают в JSON-файл
// на диске (electron-store). Веб-режим и vitest работают на in-memory адаптере —
// НЕ на localStorage: обращений к web-хранилищам в коде нет вообще (§1.3, §10).
import type { PersistStorage, StateStorage, StorageValue } from 'zustand/middleware';

/** Память процесса — фолбэк для веб-режима и тестов. Ничего не пишет на диск. */
const memory = new Map<string, string>();

export const memoryStorage: StateStorage = {
  getItem: (name) => memory.get(name) ?? null,
  setItem: (name, value) => {
    memory.set(name, value);
  },
  removeItem: (name) => {
    memory.delete(name);
  },
};

/** Очистка in-memory адаптера — используется в тестах вместо localStorage.clear(). */
export const resetMemoryStorage = (): void => {
  memory.clear();
};

/** Доступен ли нативный мост (Electron). */
export const isNativePersistence = (): boolean =>
  typeof window !== 'undefined' && !!window.promtova?.stores;

const storesApi = () =>
  typeof window !== 'undefined' ? window.promtova?.stores ?? null : null;

/**
 * Адаптер поверх IPC. Любая ошибка моста — прозрачный откат на in-memory,
 * чтобы UI никогда не падал из-за хранилища.
 */
export const nativeStorage: StateStorage = {
  getItem: async (name) => {
    const api = storesApi();
    if (!api) return memoryStorage.getItem(name);
    try {
      return await api.get(name as never);
    } catch {
      return memoryStorage.getItem(name);
    }
  },

  setItem: async (name, value) => {
    const api = storesApi();
    if (!api) return memoryStorage.setItem(name, value);
    try {
      await api.set(name as never, value);
    } catch {
      memoryStorage.setItem(name, value);
    }
  },

  removeItem: async (name) => {
    const api = storesApi();
    if (api) {
      try {
        await api.remove(name as never);
      } catch {
        // игнорируем: ниже всё равно чистим память
      }
    }
    memoryStorage.removeItem(name);
  },
};

/**
 * Дебаунс-хранилище persist НА УРОВНЕ ОБЪЕКТОВ (не строк).
 * База выросла до ~90 МБ (6k+ промтов): JSON.stringify всего стейта на каждое
 * изменение (~350 мс) вешал печатание и открытие промтов. Раньше дебаунс стоял
 * ПОСЛЕ сериализации (createJSONStorage) — то есть сериализация всё равно
 * платилась на каждый set. Теперь zustand отдаёт нам объект состояния,
 * мы держим его в pending (без стрингдификации) и сериализуем один раз
 * при флеше: после 600 мс паузы, при закрытии окна или сворачивании.
 * Формат файла тот же ({state, version} JSON), совместимость полная.
 */
export const PERSIST_DEBOUNCE_MS = 600;
const pendingWrites = new Map<string, StorageValue<unknown>>();
const writeTimers = new Map<string, ReturnType<typeof setTimeout>>();
// Последний снимок, который реально лежит на диске (или отправлен в main).
// Нужен для инкрементального патча: при правке одного промта в main уходит
// только он, а не structured clone всей 89-МБ базы (он блокировал renderer
// на 400-800 мс при каждом флеше после печатания).
const lastSynced = new Map<string, StorageValue<unknown>>();

export interface PersistArrayPatch {
  full?: unknown[];
  order?: string[];
  upserts?: unknown[];
  removed?: string[];
}

export interface PersistPatch {
  __promtovaPatch: 1;
  version: number;
  set: Record<string, unknown>;
  arrays: Record<string, PersistArrayPatch>;
}

const idOf = (item: unknown): string | null => {
  if (!item || typeof item !== 'object') return null;
  const id = (item as { id?: unknown }).id;
  return typeof id === 'string' && id.length > 0 ? id : null;
};

export const diffPersistedState = (
  prev: StorageValue<unknown> | undefined,
  next: StorageValue<unknown>,
): PersistPatch | 'full' | null => {
  if (
    !prev ||
    !prev.state ||
    typeof prev.state !== 'object' ||
    !next.state ||
    typeof next.state !== 'object' ||
    prev.version !== next.version
  ) {
    return 'full';
  }
  const prevState = prev.state as Record<string, unknown>;
  const nextState = next.state as Record<string, unknown>;
  const set: Record<string, unknown> = {};
  const arrays: Record<string, PersistArrayPatch> = {};
  const keys = new Set([...Object.keys(prevState), ...Object.keys(nextState)]);
  for (const key of keys) {
    const a = prevState[key];
    const b = nextState[key];
    if (Object.is(a, b)) continue;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length === 0 && b.length === 0) continue;
      const prevIds: string[] = [];
      const prevById = new Map<string, unknown>();
      let usable = true;
      for (const item of a) {
        const id = idOf(item);
        if (!id || prevById.has(id)) {
          usable = false;
          break;
        }
        prevIds.push(id);
        prevById.set(id, item);
      }
      const nextIds: string[] = [];
      const nextIdSet = new Set<string>();
      if (usable) {
        for (const item of b) {
          const id = idOf(item);
          if (!id || nextIdSet.has(id)) {
            usable = false;
            break;
          }
          nextIds.push(id);
          nextIdSet.add(id);
        }
      }
      if (!usable) {
        set[key] = b;
        continue;
      }
      const upserts: unknown[] = [];
      for (const item of b) {
        const id = idOf(item) as string;
        if (prevById.get(id) !== item) upserts.push(item);
      }
      const removed = prevIds.filter((id) => !nextIdSet.has(id));
      let orderChanged = prevIds.length !== nextIds.length;
      if (!orderChanged) {
        for (let i = 0; i < prevIds.length; i++) {
          if (prevIds[i] !== nextIds[i]) {
            orderChanged = true;
            break;
          }
        }
      }
      if (!orderChanged && upserts.length === 0 && removed.length === 0) continue;
      const patch: PersistArrayPatch = {};
      if (orderChanged) patch.order = nextIds;
      if (upserts.length > 0) patch.upserts = upserts;
      if (removed.length > 0) patch.removed = removed;
      arrays[key] = patch;
      continue;
    }
    set[key] = b;
  }
  if (Object.keys(set).length === 0 && Object.keys(arrays).length === 0) return null;
  return { __promtovaPatch: 1, version: next.version ?? 0, set, arrays };
};

export const flushPendingWrites = (name?: string): void => {
  const flushOne = (key: string) => {
    const value = pendingWrites.get(key);
    if (value === undefined) return;
    pendingWrites.delete(key);
    const timer = writeTimers.get(key);
    if (timer) clearTimeout(timer);
    writeTimers.delete(key);
    // В Electron объект/патч уходит в main-процесс (structured clone):
    // сериализация базы на ~90 МБ идёт не в рендерере, а в main.
    const bridge = typeof window !== 'undefined' ? window.promtova?.stores : undefined;
    if (bridge && typeof bridge.set === 'function') {
      const prev = lastSynced.get(key);
      if (typeof bridge.patch === 'function') {
        const diff = diffPersistedState(prev, value);
        if (diff === null) {
          lastSynced.set(key, value);
          return;
        }
        if (diff !== 'full') {
          lastSynced.set(key, value);
          const resetOnFail = () => {
            lastSynced.delete(key);
            // следующий флеш отправит полный снимок (fallback, без потери данных)
            if (!pendingWrites.has(key)) {
              pendingWrites.set(key, value);
              const t = setTimeout(() => flushPendingWrites(key), 1000);
              writeTimers.set(key, t);
            }
          };
          void Promise.resolve(bridge.patch(key as never, diff))
            .then((ok) => {
              if (ok === false) resetOnFail();
            })
            .catch(resetOnFail);
          return;
        }
      }
      lastSynced.set(key, value);
      const fail = () => lastSynced.delete(key);
      void Promise.resolve(bridge.set(key as never, value as unknown as string)).then(
        (ok) => {
          if (ok === false) fail();
        },
        fail,
      );
    } else {
      lastSynced.set(key, value);
      void nativeStorage.setItem(key, JSON.stringify(value));
    }
  };
  if (name) flushOne(name);
  else [...pendingWrites.keys()].forEach(flushOne);
};

if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => flushPendingWrites());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPendingWrites();
  });
}

export const createDebouncedPersistStorage = <S,>(): PersistStorage<S> => ({
  getItem: async (name) => {
    const pending = pendingWrites.get(name);
    if (pending) return pending as StorageValue<S>;
    const raw = (await nativeStorage.getItem(name)) as unknown;
    if (!raw) return null;
    // Легаси-формат: строка JSON; новый (Electron): объект как есть
    const parsed = (typeof raw === 'string' ? JSON.parse(raw) : raw) as StorageValue<S>;
    lastSynced.set(name, parsed as StorageValue<unknown>);
    return parsed;
  },
  setItem: (name, value) => {
    pendingWrites.set(name, value as StorageValue<unknown>);
    const prev = writeTimers.get(name);
    if (prev) clearTimeout(prev);
    writeTimers.set(
      name,
      setTimeout(() => flushPendingWrites(name), PERSIST_DEBOUNCE_MS),
    );
  },
  removeItem: async (name) => {
    pendingWrites.delete(name);
    lastSynced.delete(name);
    const timer = writeTimers.get(name);
    if (timer) clearTimeout(timer);
    writeTimers.delete(name);
    await nativeStorage.removeItem(name);
  },
});

/** Путь к файлу данных (для окна «Настройки»), null в веб-режиме. */
export const getDataPath = (): string | null =>
  (typeof window !== 'undefined' && window.promtova?.app?.dataPath) || null;

/** Полный сброс базы: очищаем нативный файл и память (§8). */
export const resetAllData = async (): Promise<void> => {
  pendingWrites.clear();
  lastSynced.clear();
  await nativeStorage.removeItem('promtova-state');
  await nativeStorage.removeItem('promtova-theme');
  resetMemoryStorage();
};
