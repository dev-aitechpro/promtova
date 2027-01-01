import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  createDebouncedPersistStorage,
  flushPendingWrites,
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
});
