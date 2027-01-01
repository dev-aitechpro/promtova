// Тесты обёртки над electron-store (§2.2, §5.4 ТЗ).
// Импортируем CommonJS-модуль; типы заданы в src/types/electron-cjs.d.ts.
import { describe, it, expect } from 'vitest';
import { createStoreService, STORE_KEYS } from '../../electron/storeService.cjs';

type StoreLike = {
  data: Record<string, unknown>;
  get: (k: string) => unknown;
  set: (k: string, v: unknown) => void;
  delete: (k: string) => void;
};

const makeStore = (initial: Record<string, unknown> = {}): StoreLike => {
  const data: Record<string, unknown> = { ...initial };
  return {
    data,
    get: (k: string) => data[k],
    set: (k: string, v: unknown) => {
      data[k] = v;
    },
    delete: (k: string) => {
      delete data[k];
    },
  };
};

describe('storeService — обёртка над electron-store (§2.2, §5.4)', () => {
  it('STORE_KEYS ограничивает допустимые ключи', () => {
    expect(STORE_KEYS).toEqual(['promtova-state', 'promtova-theme']);
  });

  it('get возвращает JSON.stringify значения', () => {
    const s = createStoreService(
      makeStore({ 'promtova-state': { state: { a: 1 }, version: 2 } }),
    );
    expect(s.get('promtova-state')).toBe(JSON.stringify({ state: { a: 1 }, version: 2 }));
  });

  it('get → null, если ключа нет', () => {
    const s = createStoreService(makeStore());
    expect(s.get('promtova-state')).toBeNull();
  });

  it('get → null при повреждённом/бросающем store.get', () => {
    const bad = {
      get: () => {
        throw new Error('corrupt');
      },
      set: () => undefined,
      delete: () => undefined,
    };
    const s = createStoreService(bad as unknown as StoreLike);
    expect(s.get('promtova-state')).toBeNull();
  });

  it('set парсит JSON и сохраняет структуру {state, version}', () => {
    const store = makeStore();
    const s = createStoreService(store);
    expect(s.set('promtova-state', JSON.stringify({ state: { x: 1 }, version: 2 }))).toBe(true);
    expect(store.data['promtova-state']).toEqual({ state: { x: 1 }, version: 2 });
  });

  it('set → false для неизвестного ключа', () => {
    const s = createStoreService(makeStore());
    expect(s.set('other' as 'promtova-state', '{}')).toBe(false);
  });

  it('remove удаляет ключ', () => {
    const store = makeStore({ 'promtova-theme': { state: {} } });
    const s = createStoreService(store);
    expect(s.remove('promtova-theme')).toBe(true);
    expect(store.data['promtova-theme']).toBeUndefined();
  });

  it('set принимает готовый объект (object-level persist из renderer)', () => {
    const store = makeStore();
    const s = createStoreService(store);
    expect(s.set('promtova-state', { state: { x: 2 }, version: 9 })).toBe(true);
    expect(store.data['promtova-state']).toEqual({ state: { x: 2 }, version: 9 });
  });

  it('раздельное хранение: promtova-state пишется в dataStore, тема — в основной', () => {
    const main = makeStore();
    const data = makeStore();
    const s = createStoreService(main, data);
    expect(s.set('promtova-state', { state: { big: true }, version: 9 })).toBe(true);
    expect(s.set('promtova-theme', { state: { t: 1 }, version: 1 })).toBe(true);
    expect(data.data['promtova-state']).toEqual({ state: { big: true }, version: 9 });
    expect(main.data['promtova-state']).toBeUndefined();
    expect(main.data['promtova-theme']).toEqual({ state: { t: 1 }, version: 1 });
    expect(data.data['promtova-theme']).toBeUndefined();
    // get читает из нужного стора и возвращает JSON-строку
    expect(JSON.parse(s.get('promtova-state') as string)).toEqual({ state: { big: true }, version: 9 });
    // remove бьёт по нужному стору
    expect(s.remove('promtova-state')).toBe(true);
    expect(data.data['promtova-state']).toBeUndefined();
  });

  it('get возвращает строку как есть, если в сторе лежит строка (легаси)', () => {
    const s = createStoreService(makeStore({ 'promtova-state': '{"state":{"a":1},"version":9}' }));
    expect(s.get('promtova-state')).toBe('{"state":{"a":1},"version":9}');
  });

  it('get/set/remove отклоняют ключи вне STORE_KEYS', () => {
    const s = createStoreService(makeStore());
    expect(s.get('random' as 'promtova-state')).toBeNull();
    expect(s.set('random' as 'promtova-state', '{}')).toBe(false);
    expect(s.remove('random' as 'promtova-state')).toBe(false);
  });

  it('patch применяет инкрементальный патч к кэшу и сохраняет в стор', () => {
    const data = makeStore({
      'promtova-state': {
        state: { prompts: [{ id: 'a', t: 1 }, { id: 'b', t: 2 }], sort: 'updated' },
        version: 9,
      },
    });
    const s = createStoreService(makeStore(), data);
    const ok = s.patch('promtova-state', {
      __promtovaPatch: 1,
      version: 9,
      set: { sort: 'title' },
      arrays: {
        prompts: {
          order: ['b', 'a', 'c'],
          upserts: [{ id: 'c', t: 3 }, { id: 'b', t: 20 }],
          removed: [],
        },
      },
    });
    expect(ok).toBe(true);
    expect(data.data['promtova-state']).toEqual({
      state: {
        prompts: [{ id: 'b', t: 20 }, { id: 'a', t: 1 }, { id: 'c', t: 3 }],
        sort: 'title',
      },
      version: 9,
    });
    // get читает обновлённый кэш
    expect(JSON.parse(s.get('promtova-state') as string).state.sort).toBe('title');
  });

  it('patch удаляет элементы без смены порядка', () => {
    const data = makeStore({
      'promtova-state': {
        state: { prompts: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] },
        version: 9,
      },
    });
    const s = createStoreService(makeStore(), data);
    expect(
      s.patch('promtova-state', {
        __promtovaPatch: 1,
        version: 9,
        set: {},
        arrays: { prompts: { removed: ['b'] } },
      }),
    ).toBe(true);
    expect(
      (data.data['promtova-state'] as { state: { prompts: unknown[] } }).state.prompts,
    ).toEqual([{ id: 'a' }, { id: 'c' }]);
  });

  it('patch возвращает false для неизвестного ключа или отсутствующей базы', () => {
    const s = createStoreService(makeStore());
    expect(s.patch('promtova-state', { __promtovaPatch: 1, version: 9, set: {}, arrays: {} })).toBe(false);
    expect(s.patch('other' as 'promtova-state', {})).toBe(false);
  });
});
