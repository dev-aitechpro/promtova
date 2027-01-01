import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  debouncedNativeStorage,
  flushPendingWrites,
  PERSIST_DEBOUNCE_MS,
  nativeStorage,
  resetMemoryStorage,
} from './nativeStorage';

beforeEach(() => {
  vi.useFakeTimers();
  resetMemoryStorage();
});

afterEach(() => {
  flushPendingWrites();
  vi.useRealTimers();
});

describe('debouncedNativeStorage', () => {
  it('не пишет сразу, а отдаёт последнее значение из pending', async () => {
    debouncedNativeStorage.setItem('k', 'v1');
    expect(await debouncedNativeStorage.getItem('k')).toBe('v1');
    expect(await nativeStorage.getItem('k')).toBeNull();
  });

  it('сбрасывает таймер при повторной записи и пишет только последнее', async () => {
    debouncedNativeStorage.setItem('k', 'v1');
    vi.advanceTimersByTime(PERSIST_DEBOUNCE_MS - 100);
    debouncedNativeStorage.setItem('k', 'v2');
    vi.advanceTimersByTime(PERSIST_DEBOUNCE_MS - 100);
    expect(await nativeStorage.getItem('k')).toBeNull();
    vi.advanceTimersByTime(100);
    expect(await nativeStorage.getItem('k')).toBe('v2');
  });

  it('flushPendingWrites пишет немедленно (beforeunload-сценарий)', async () => {
    debouncedNativeStorage.setItem('k', 'v1');
    flushPendingWrites();
    expect(await nativeStorage.getItem('k')).toBe('v1');
  });

  it('removeItem отменяет отложенную запись', async () => {
    debouncedNativeStorage.setItem('k', 'v1');
    await debouncedNativeStorage.removeItem('k');
    vi.advanceTimersByTime(PERSIST_DEBOUNCE_MS * 2);
    expect(await nativeStorage.getItem('k')).toBeNull();
  });
});
