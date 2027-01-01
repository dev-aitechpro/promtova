import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  createDebouncedPersistStorage,
  flushPendingWrites,
  diffPersistedState,
  PERSIST_DEBOUNCE_MS,
  nativeStorage,
  resetMemoryStorage,
} from './nativeStorage';

const storage = createDebouncedPersistStorage<{ a: number }>();

beforeEach(() => {
  vi.useFakeTimers();
  resetMemoryStorage();
});

afterEach(() => {
  flushPendingWrites();
  vi.useRealTimers();
});

describe('createDebouncedPersistStorage (object-level)', () => {
  it('держит объект в pending без записи в хранилище, getItem отдаёт его же', async () => {
    storage.setItem('k', { state: { a: 1 }, version: 9 });
    expect(await storage.getItem('k')).toEqual({ state: { a: 1 }, version: 9 });
    expect(await nativeStorage.getItem('k')).toBeNull();
  });

  it('сбрасывает таймер при повторной записи и пишет только последнее (сериализуя при флеше)', async () => {
    storage.setItem('k', { state: { a: 1 }, version: 9 });
    vi.advanceTimersByTime(PERSIST_DEBOUNCE_MS - 100);
    storage.setItem('k', { state: { a: 2 }, version: 9 });
    vi.advanceTimersByTime(PERSIST_DEBOUNCE_MS - 100);
    expect(await nativeStorage.getItem('k')).toBeNull();
    vi.advanceTimersByTime(100);
    const raw = await nativeStorage.getItem('k');
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw as string)).toEqual({ state: { a: 2 }, version: 9 });
  });

  it('flushPendingWrites пишет немедленно (beforeunload-сценарий)', async () => {
    storage.setItem('k', { state: { a: 3 }, version: 9 });
    flushPendingWrites();
    const raw = await nativeStorage.getItem('k');
    expect(JSON.parse(raw as string)).toEqual({ state: { a: 3 }, version: 9 });
  });

  it('removeItem отменяет отложенную запись', async () => {
    storage.setItem('k', { state: { a: 1 }, version: 9 });
    await storage.removeItem('k');
    vi.advanceTimersByTime(PERSIST_DEBOUNCE_MS * 2);
    expect(await nativeStorage.getItem('k')).toBeNull();
  });

  it('в Electron пишет объект через мост без JSON.stringify в рендерере', async () => {
    const set = vi.fn(async () => undefined);
    const w = window as unknown as { promtova?: unknown };
    const prev = w.promtova;
    w.promtova = { stores: { set, get: async () => null } };
    try {
      storage.setItem('promtova-state', { state: { a: 5 }, version: 9 } as never);
      flushPendingWrites();
      expect(set).toHaveBeenCalledWith('promtova-state', { state: { a: 5 }, version: 9 });
    } finally {
      w.promtova = prev;
    }
  });

  it('getItem читает записанное ранее значение из хранилища', async () => {
    await nativeStorage.setItem('k', JSON.stringify({ state: { a: 7 }, version: 9 }));
    expect(await storage.getItem('k')).toEqual({ state: { a: 7 }, version: 9 });
  });

  it('инкрементальный патч: при правке одного промта в main уходит только он', async () => {
    const p1 = { id: 'p1', title: 'one' };
    const p2 = { id: 'p2', title: 'two' };
    const initial = { state: { prompts: [p1, p2], other: 1 }, version: 9 };
    const patch = vi.fn(async () => true);
    const set = vi.fn(async () => true);
    const w = window as unknown as { promtova?: unknown };
    const prev = w.promtova;
    w.promtova = {
      stores: {
        get: async () => JSON.stringify(initial),
        patch,
        set,
        remove: async () => undefined,
      },
    };
    try {
      const loaded = (await storage.getItem('promtova-state')) as unknown as {
        state: { prompts: Array<{ id: string; title: string }>; other: number };
        version: number;
      };
      expect(loaded).toEqual(initial);
      const p2next = { id: 'p2', title: 'two edited' };
      storage.setItem('promtova-state', {
        state: { prompts: [loaded.state.prompts[0], p2next], other: 1 },
        version: 9,
      } as never);
      flushPendingWrites();
      expect(set).not.toHaveBeenCalled();
      expect(patch).toHaveBeenCalledTimes(1);
      const [key, sent] = patch.mock.calls[0] as unknown as [string, Record<string, unknown>];
      expect(key).toBe('promtova-state');
      expect(sent).toMatchObject({
        __promtovaPatch: 1,
        version: 9,
        set: {},
        arrays: { prompts: { upserts: [p2next] } },
      });
      expect((sent as { arrays: { prompts: { order?: unknown } } }).arrays.prompts.order).toBeUndefined();
    } finally {
      w.promtova = prev;
    }
  });

  it('diffPersistedState: порядок, удаление и скаляры', () => {
    const a = { id: 'a', v: 1 };
    const b = { id: 'b', v: 2 };
    const prev = { state: { prompts: [a, b], sort: 'updated' }, version: 9 };
    const next = { state: { prompts: [b, a, { id: 'c', v: 3 }], sort: 'title' }, version: 9 };
    const d = diffPersistedState(prev, next);
    expect(d).not.toBeNull();
    expect(d).not.toBe('full');
    if (d && d !== 'full') {
      expect(d.set).toEqual({ sort: 'title' });
      expect(d.arrays.prompts.order).toEqual(['b', 'a', 'c']);
      expect(d.arrays.prompts.upserts).toEqual([{ id: 'c', v: 3 }]);
    }
    // Без изменений — null (не гоняем IPC впустую)
    expect(diffPersistedState(prev, { state: { prompts: [a, b], sort: 'updated' }, version: 9 })).toBeNull();
    // Смена версии — полный снимок (миграция)
    expect(diffPersistedState(prev, { state: prev.state, version: 10 })).toBe('full');
  });
});
