// Тесты встроенных публичных коллекций GitHub (electron/builtinCollections.cjs).
// Проверяем: чистое слияние без перезаписи пользовательских данных, дедуп по
// sourceId+externalId, идемпотентность по маркеру и целостность реального бандла.
import { describe, it, expect } from 'vitest';
import {
  BUNDLE_VERSION,
  COLLECTIONS_FOLDER,
  MARKER_KEY,
  loadBuiltinBundle,
  mergeBuiltinData,
  applyBuiltinCollections,
} from '../../electron/builtinCollections.cjs';
import { seedPromptSources } from '../store/seedSources';

const makePrompt = (id: string, sourceId: string, externalId: string, extra: Record<string, unknown> = {}) => ({
  id,
  title: `Prompt ${id}`,
  content: `Content ${id}`,
  folder: COLLECTIONS_FOLDER,
  tags: ['github-sync'],
  source: {
    sourceId,
    externalId,
    repo: 'owner/repo',
    url: 'https://github.com/owner/repo',
    contentHash: 'h',
    syncedAt: '2027-01-01T00:00:00Z',
  },
  ...extra,
});

const bundle = {
  version: BUNDLE_VERSION,
  folder: {
    id: 'folder-github-collections',
    name: COLLECTIONS_FOLDER,
    parent: null,
    children: [],
    icon: 'Globe',
    color: '#FF6B35',
  },
  sources: [
    { id: 'src-a', name: 'Source A', repo: 'owner/a', enabled: true },
    { id: 'src-b', name: 'Source B', repo: 'owner/b', enabled: true },
  ],
  prompts: [
    makePrompt('col-1', 'src-a', 'ext-1'),
    makePrompt('col-2', 'src-b', 'ext-2'),
  ],
};

const makeStore = (initial: Record<string, unknown> = {}) => {
  const data: Record<string, unknown> = { ...initial };
  const sets: Array<[string, unknown]> = [];
  return {
    data,
    sets,
    get: (key: string) => data[key],
    set: (key: string, value: unknown) => {
      data[key] = value;
      sets.push([key, value]);
    },
    delete: (key: string) => {
      delete data[key];
    },
  };
};

describe('mergeBuiltinData — слияние встроенных коллекций', () => {
  it('чистая установка: создаёт состояние с коллекциями и источниками, версия persist сохраняется', () => {
    const result = mergeBuiltinData(null, bundle);
    expect(result.changed).toBe(true);
    expect(result.fresh).toBe(true);
    expect(result.addedPrompts).toBe(2);
    expect(result.addedSources).toBe(2);
    const state = result.persisted.state;
    expect(result.persisted.version).toBe(9);
    expect(state.prompts).toHaveLength(2);
    expect(state.promptSources).toHaveLength(2);
    // без fresh-секции остаётся хотя бы папка коллекций; «Склад» — из seed renderer
    expect((state.folders as Array<{ name: string }>).map((f) => f.name)).toEqual([COLLECTIONS_FOLDER]);
    expect(state).not.toHaveProperty('resources');
  });

  it('сохраняет личные промты, папки и правки пользователя; добавляет только недостающее', () => {
    const personal = {
      id: 'personal-1',
      title: 'Мой личный промт',
      content: 'секрет',
      folder: 'Premium',
      tags: [],
      source: undefined,
    };
    const editedCollection = {
      ...makePrompt('old-id', 'src-a', 'ext-1'),
      title: 'Отредактированный пользователем',
      content: 'моя правка',
    };
    const customSource = {
      id: 'src-a',
      name: 'Моё имя источника',
      repo: 'owner/a',
      enabled: false,
    };
    const persisted = {
      version: 9,
      state: {
        prompts: [personal, editedCollection],
        folders: [{ id: 'f-personal', name: 'Premium', parent: null, children: [], order: 0 }],
        promptSources: [customSource],
        resources: [{ id: 'r1' }],
      },
    };

    const result = mergeBuiltinData(persisted, bundle);
    expect(result.changed).toBe(true);
    expect(result.addedPrompts).toBe(1); // col-1 — дубль по sourceId+externalId, col-2 — новый
    expect(result.addedSources).toBe(1); // src-a не трогаем, src-b добавляем
    expect(result.addedFolder).toBe(1);

    const state = result.persisted.state as {
      prompts: Array<Record<string, unknown>>;
      folders: Array<Record<string, unknown>>;
      promptSources: Array<Record<string, unknown>>;
      resources: unknown[];
    };
    expect(state.prompts).toHaveLength(3);
    expect(state.prompts[0]).toEqual(personal);
    // отредактированный промт не перезаписан, несмотря на другой id
    expect(state.prompts[1]).toEqual(editedCollection);
    expect((state.prompts[2].source as { externalId: string }).externalId).toBe('ext-2');
    // существующий источник пользователя не перезаписан
    expect(state.promptSources[0]).toEqual(customSource);
    expect(state.promptSources.map((s) => s.id)).toEqual(['src-a', 'src-b']);
    // папка коллекций добавлена в конец, личная папка на месте
    expect(state.folders[0].name).toBe('Premium');
    expect(state.folders[1].name).toBe(COLLECTIONS_FOLDER);
    expect(state.resources).toEqual([{ id: 'r1' }]);
  });

  it('идемпотентно: второй проход не находит изменений и не переписывает состояние', () => {
    const first = mergeBuiltinData(null, bundle);
    const second = mergeBuiltinData(first.persisted, bundle);
    expect(second.changed).toBe(false);
    expect(second.addedPrompts).toBe(0);
    expect(second.addedSources).toBe(0);
    expect(second.addedFolder).toBe(0);
  });

  it('не дублирует папку коллекций, если она уже есть по имени', () => {
    const persisted = {
      version: 9,
      state: {
        prompts: [],
        folders: [{ id: 'other-id', name: COLLECTIONS_FOLDER, parent: null, children: [], order: 0 }],
        promptSources: [{ id: 'src-a' }, { id: 'src-b' }],
      },
    };
    const result = mergeBuiltinData(persisted, bundle);
    expect(result.addedFolder).toBe(0);
    expect((result.persisted.state.folders as unknown[]).length).toBe(1);
  });
});

describe('applyBuiltinCollections — применение к хранилищу по маркеру', () => {
  it('применяет один раз, пишет состояние и маркер, повторный запуск пропускает', () => {
    const main = makeStore();
    const data = makeStore();
    const store = { store: main, dataStore: data };

    const first = applyBuiltinCollections(store, { bundle });
    expect(first.skipped).toBe(false);
    expect(first.wrote).toBe(true);
    expect(first.addedPrompts).toBe(2);
    expect(main.data[MARKER_KEY]).toBe(BUNDLE_VERSION);
    expect((data.data['promtova-state'] as { state: { prompts: unknown[] } }).state.prompts).toHaveLength(2);

    const writesBefore = data.sets.length;
    const second = applyBuiltinCollections(store, { bundle });
    expect(second.skipped).toBe(true);
    expect(data.sets.length).toBe(writesBefore);
  });

  it('если все данные уже есть — состояние не переписывается, маркер ставится', () => {
    const first = mergeBuiltinData(null, bundle);
    const main = makeStore();
    const data = makeStore({ 'promtova-state': first.persisted });
    const result = applyBuiltinCollections(
      { store: main, dataStore: data },
      { bundle },
    );
    expect(result.skipped).toBe(false);
    expect(result.wrote).toBe(false);
    expect(data.sets.length).toBe(0);
    expect(main.data[MARKER_KEY]).toBe(BUNDLE_VERSION);
  });

  it('при повреждённом бандле возвращает ошибку и не ставит маркер', () => {
    const main = makeStore();
    const data = makeStore();
    const result = applyBuiltinCollections(
      { store: main, dataStore: data },
      { bundlePath: '/no/such/bundle.br' },
    );
    expect(result.skipped).toBe(true);
    expect(result.error).toBeTruthy();
    expect(main.data[MARKER_KEY]).toBeUndefined();
  });
});

describe('реальный бандл электрон-релиза', () => {
  it('содержит только публичные коллекции GitHub и 10 источников', () => {
    const real = loadBuiltinBundle();
    expect(real.version).toBe(BUNDLE_VERSION);
    expect(real.prompts).toHaveLength(6052);
    expect(real.sources).toHaveLength(10);

    const keys = new Set<string>();
    const ids = new Set<string>();
    for (const p of real.prompts) {
      expect(p.folder).toBe(COLLECTIONS_FOLDER);
      const src = p.source as { sourceId?: string; externalId?: string } | undefined;
      expect(src?.sourceId).toBeTruthy();
      expect(src?.externalId).toBeTruthy();
      const key = `${src?.sourceId}\u0000${src?.externalId}`;
      expect(keys.has(key)).toBe(false);
      keys.add(key);
      expect(ids.has(p.id as string)).toBe(false);
      ids.add(p.id as string);
    }

    const bundleIds = (real.sources as Array<{ id: string }>).map((s) => s.id).sort();
    const seedIds = seedPromptSources.map((s) => s.id).sort();
    expect(bundleIds).toEqual(seedIds);

    // fresh-секция для чистой установки: дефолтные папки (включая коллекции) и демо-промты
    expect(real.fresh?.folders?.length).toBeGreaterThanOrEqual(5);
    expect(real.fresh?.prompts?.length).toBeGreaterThan(0);
    const freshFolderNames = real.fresh?.folders?.map((f) => f.name) ?? [];
    expect(freshFolderNames).toContain(COLLECTIONS_FOLDER);
  }, 30000);
});
