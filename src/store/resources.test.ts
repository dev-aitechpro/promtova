import { describe, it, expect, beforeEach } from 'vitest';
import { usePromtovaStore, migratePersisted, seedResources } from './usePromtovaStore';
import { normalizeFolders } from '../utils/folders';
import type { Folder, Prompt } from '../shared/types';

const prompt = (over: Partial<Prompt> = {}): Prompt => ({
  id: 'p1',
  title: 'T',
  tags: [],
  preview: '',
  path: 'Dev/T',
  content: 'text',
  vars: {},
  starred: false,
  folder: 'Dev',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
  usageCount: 0,
  ...over,
});

const folder = (over: Partial<Folder> = {}): Folder => ({
  id: 'f1',
  name: 'Dev',
  parent: null,
  children: [],
  icon: 'Folder',
  color: '#FF6B35',
  order: 0,
  ...over,
});

beforeEach(() => {
  usePromtovaStore.setState({
    prompts: [prompt()],
    folders: normalizeFolders([folder()]),
    tags: [],
    versions: [],
    resources: [],
    selectedPromptId: 'p1',
    selectedFolderId: 'all',
    searchQuery: '',
    activeTagFilters: [],
    editorMode: 'edit',
    sortBy: 'updated',
    isDirty: false,
    lastSavedAt: null,
    autosave: true,
    editorFontSize: 13,
  });
});

const s = () => usePromtovaStore.getState();

describe('миграция «Склада» v4→v5', () => {
  it('данные без поля resources получают сиды из каталога', () => {
    const migrated = migratePersisted({ prompts: [prompt()], folders: [folder()] }, 4);
    expect(migrated.resources.length).toBe(seedResources.length);
    expect(migrated.resources.some((r) => r.name === 'Impeccable')).toBe(true);
    expect(migrated.resources.find((r) => r.name === 'Impeccable')?.commands.length).toBeGreaterThan(0);
  });

  it('миграция с v5 домёрживает недостающие сиды каталогов (v6), с v6 — нет', () => {
    const fromV5 = migratePersisted({ prompts: [prompt()], folders: [folder()], resources: [] }, 5);
    expect(fromV5.resources.length).toBe(seedResources.length);
    const fromV6 = migratePersisted({ prompts: [prompt()], folders: [folder()], resources: [] }, 6);
    expect(fromV6.resources).toEqual([]);
  });

  it('при v6-мердже отредактированная пользователем карточка не дублируется и не затирается', () => {
    const mine = {
      id: 'mine-1',
      name: 'Impeccable (мой перевод)',
      url: 'https://impeccable.style/',
      kind: 'skill',
      description: 'моё описание',
      commands: [{ command: '/audit', description: 'мой перевод' }],
      createdAt: '2026-10-01T00:00:00Z',
    };
    const migrated = migratePersisted(
      { prompts: [prompt()], folders: [folder()], resources: [mine] },
      5,
    );
    const found = migrated.resources.filter((r) => r.url === 'https://impeccable.style/');
    expect(found).toHaveLength(1);
    expect(found[0].name).toBe('Impeccable (мой перевод)');
    expect(found[0].description).toBe('моё описание');
    expect(migrated.resources.length).toBe(seedResources.length);
  });

  it('миграция v6→v7 домёрживает команды сидов, не затирая пользовательские описания', () => {
    const mine = {
      id: 'mine-imp',
      name: 'Impeccable',
      url: 'https://impeccable.style/',
      kind: 'skill',
      description: 'моя карточка',
      commands: [{ command: '/audit', description: 'мой перевод аудита' }],
      createdAt: '2026-10-01T00:00:00Z',
    };
    const migrated = migratePersisted(
      { prompts: [prompt()], folders: [folder()], resources: [mine] },
      6,
    );
    expect(migrated.resources).toHaveLength(1); // новые карточки не добавляются
    const r = migrated.resources[0];
    expect(r.description).toBe('моя карточка');
    // пользовательский перевод /audit сохранён
    expect(r.commands.find((c) => c.command === '/audit')?.description).toBe('мой перевод аудита');
    // недостающие команды сида добавлены
    expect(r.commands.some((c) => c.command === '/init')).toBe(true);
  });

  it('миграция v8→v9 переводит сид-источники на tree/details и сбрасывает lastSyncAt', () => {
    const migrated = migratePersisted(
      {
        prompts: [prompt()],
        folders: [folder()],
        promptSources: [
          {
            id: 'src-agency-agents',
            name: 'Agency Agents',
            repo: 'msitarzewski/agency-agents',
            url: 'https://github.com/msitarzewski/agency-agents',
            filePath: 'README.md',
            format: 'sections',
            category: 'Агенты',
            enabled: true,
            createdAt: '2026-09-01T00:00:00Z',
            lastSyncAt: '2026-12-20T00:00:00Z',
          },
          {
            id: 'custom-1',
            name: 'Мой источник',
            repo: 'me/mine',
            url: 'https://github.com/me/mine',
            filePath: 'prompts.md',
            format: 'sections',
            category: '',
            enabled: true,
            createdAt: '2026-09-01T00:00:00Z',
          },
        ],
      },
      8,
    );
    const agency = migrated.promptSources.find((s) => s.id === 'src-agency-agents')!;
    expect(agency.format).toBe('tree');
    expect(agency.filePath).toBe('');
    expect(agency.lastSyncAt).toBeUndefined();
    const custom = migrated.promptSources.find((s) => s.id === 'custom-1')!;
    expect(custom.format).toBe('sections');
    expect(custom.filePath).toBe('prompts.md');
  });

  it('битые записи «Склада» отфильтровываются, валидные проходят', () => {
    // версия 6: без домёржа сидов — чистая проверка нормализации
    const migrated = migratePersisted(
      {
        prompts: [prompt()],
        folders: [folder()],
        resources: [
          { id: 'r1', name: 'Ок', url: 'https://x.dev', kind: 'weird', commands: [{ command: '/go', description: 'd' }, { command: 'nope' }] },
          { broken: true },
          null,
        ],
      },
      6,
    );
    expect(migrated.resources).toHaveLength(1);
    expect(migrated.resources[0].kind).toBe('link');
    expect(migrated.resources[0].commands).toEqual([{ command: '/go', description: 'd' }]);
  });
});

describe('addResource / deleteResource', () => {
  it('добавляет наверх и отбрасывает команды без слэша', () => {
    const created = s().addResource({
      name: 'Мой скилл',
      url: 'https://github.com/me/skill',
      kind: 'skill',
      description: 'описание',
      commands: [
        { command: '/run', description: 'запуск' },
        { command: 'без слэша', description: 'мусор' },
      ],
    });
    expect(created.id).toBeTruthy();
    expect(s().resources[0].id).toBe(created.id);
    expect(s().resources[0].commands).toEqual([{ command: '/run', description: 'запуск' }]);
  });

  it('редактирует описание команды (перевод) и саму команду', () => {
    const r = s().addResource({
      name: 'R',
      url: '',
      kind: 'skill',
      description: '',
      commands: [{ command: '/audit', description: 'full UX audit' }],
    });
    expect(s().updateResourceCommand(r.id, 0, { description: 'полный UX-аудит' })).toBe(true);
    expect(s().resources[0].commands[0]).toEqual({ command: '/audit', description: 'полный UX-аудит' });
    expect(s().updateResourceCommand(r.id, 0, { command: 'polish' })).toBe(true);
    expect(s().resources[0].commands[0].command).toBe('/polish');
    // невалидная команда и дубликат отклоняются
    expect(s().updateResourceCommand(r.id, 0, { command: 'не команда' })).toBe(false);
    expect(s().resources[0].commands[0].command).toBe('/polish');
  });

  it('добавляет и удаляет команды сохранённого ресурса', () => {
    const r = s().addResource({ name: 'R', url: '', kind: 'skill', description: '', commands: [] });
    expect(s().addResourceCommand(r.id, { command: 'init', description: 'контекст' })).toBe(true);
    expect(s().resources[0].commands).toEqual([{ command: '/init', description: 'контекст' }]);
    // дубликат с описанием дополняет существующую пустую
    const r2 = s().addResource({
      name: 'R2',
      url: '',
      kind: 'skill',
      description: '',
      commands: [{ command: '/go', description: '' }],
    });
    expect(s().addResourceCommand(r2.id, { command: '/go', description: 'вперёд' })).toBe(true);
    expect(s().resources.find((x) => x.id === r2.id)?.commands).toEqual([
      { command: '/go', description: 'вперёд' },
    ]);
    s().removeResourceCommand(r.id, 0);
    expect(s().resources.find((x) => x.id === r.id)?.commands).toEqual([]);
  });

  it('updateResource полностью меняет карточку: имя, ссылку, тип, описание, команды', () => {
    const r = s().addResource({
      name: 'Старое имя',
      url: 'https://old.example.com',
      kind: 'link',
      description: 'старое описание',
      commands: [{ command: '/old', description: 'старая' }],
    });
    const ok = s().updateResource(r.id, {
      name: 'Новое имя',
      url: 'https://github.com/me/new',
      kind: 'project',
      description: 'новое описание',
      commands: [
        { command: 'run', description: 'запуск' },
        { command: '/RUN', description: 'дубликат не должен пройти' },
        { command: 'мусор без слэша ок', description: '' },
      ],
    });
    expect(ok).toBe(true);
    const updated = s().resources.find((x) => x.id === r.id)!;
    expect(updated.name).toBe('Новое имя');
    expect(updated.url).toBe('https://github.com/me/new');
    expect(updated.kind).toBe('project');
    expect(updated.description).toBe('новое описание');
    // 'run' нормализована в '/run'; '/RUN' — дубликат по нижнему регистру, отброшен
    expect(updated.commands).toEqual([{ command: '/run', description: 'запуск' }]);
    // id и createdAt сохраняются
    expect(updated.createdAt).toBe(r.createdAt);
  });

  it('updateResource отклоняет пустое имя и несуществующий id', () => {
    const r = s().addResource({ name: 'R', url: '', kind: 'link', description: '', commands: [] });
    expect(
      s().updateResource(r.id, { name: '  ', url: '', kind: 'link', description: '', commands: [] }),
    ).toBe(false);
    expect(
      s().updateResource('nope', { name: 'X', url: '', kind: 'link', description: '', commands: [] }),
    ).toBe(false);
    expect(s().resources[0].name).toBe('R');
  });

  it('удаляет по id и не трогает остальные', () => {
    const a = s().addResource({ name: 'A', url: '', kind: 'link', description: '', commands: [] });
    const b = s().addResource({ name: 'B', url: '', kind: 'link', description: '', commands: [] });
    s().deleteResource(a.id);
    expect(s().resources.map((r) => r.id)).toEqual([b.id]);
  });
});
