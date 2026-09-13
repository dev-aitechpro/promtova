import { describe, it, expect, beforeEach } from 'vitest';
import { usePromtovaStore, migratePersisted } from './usePromtovaStore';
import { normalizeFolders } from '../utils/folders';
import { extractVariables, getPromptText } from '../utils/promtova';
import { detectConflicts } from '../utils/importExport';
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

const reset = (prompts: Prompt[] = [], folders: Folder[] = []) => {
  usePromtovaStore.setState({
    prompts,
    folders: normalizeFolders(folders),
    tags: [],
    selectedPromptId: prompts[0]?.id ?? null,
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
};

const s = () => usePromtovaStore.getState();

beforeEach(() => reset());

describe('createFolder (§3.1)', () => {
  it('создаёт корневую папку с иконкой и цветом', () => {
    s().createFolder('Dev', { icon: 'Code2', color: '#123456' });
    const f = s().folders[0];
    expect(f.name).toBe('Dev');
    expect(f.icon).toBe('Code2');
    expect(f.color).toBe('#123456');
    expect(f.parent).toBeNull();
  });

  it('создаёт подпапку и обновляет children родителя', () => {
    s().createFolder('Root');
    const root = s().folders[0];
    s().createFolder('Child', { parent: root.id });
    const child = s().folders.find((f) => f.name === 'Child')!;
    expect(child.parent).toBe(root.id);
    expect(s().folders.find((f) => f.id === root.id)!.children).toContain(child.id);
  });

  it('не создаёт дубль имени в той же группе', () => {
    s().createFolder('Dev');
    s().createFolder('Dev');
    expect(s().folders.filter((f) => f.name === 'Dev')).toHaveLength(1);
  });

  it('разрешает одинаковые имена в разных группах', () => {
    s().createFolder('Root');
    const root = s().folders[0];
    s().createFolder('Sub', { parent: root.id });
    s().createFolder('Sub');
    expect(s().folders.filter((f) => f.name === 'Sub')).toHaveLength(2);
  });
});

describe('renameFolder (§3.1)', () => {
  it('переименовывает и обновляет folder/path у промптов', () => {
    reset([prompt({ id: 'p1', folder: 'Dev', path: 'Dev/T' })], [folder({ id: 'root', name: 'Dev' })]);
    s().renameFolder('root', 'Development');
    expect(s().folders[0].name).toBe('Development');
    expect(s().prompts[0].folder).toBe('Development');
    expect(s().prompts[0].path).toBe('Development/T');
  });

  it('НЕ ломает иерархию — parent/children хранят id', () => {
    reset(
      [],
      [
        folder({ id: 'root', name: 'Root' }),
        folder({ id: 'c', name: 'Child', parent: 'root' }),
      ],
    );
    s().renameFolder('root', 'Renamed');
    const child = s().folders.find((f) => f.id === 'c')!;
    expect(child.parent).toBe('root'); // связь жива
    expect(s().folders.find((f) => f.id === 'root')!.children).toContain('c');
  });
});

describe('deleteFolder (§3.1, §8.6)', () => {
  it('каскадно удаляет поддерево папок и их промпты', () => {
    reset(
      [
        prompt({ id: 'p1', folder: 'Root' }),
        prompt({ id: 'p2', folder: 'Child' }),
        prompt({ id: 'p3', folder: 'Grand' }),
        prompt({ id: 'p4', folder: 'Other' }),
      ],
      [
        folder({ id: 'root', name: 'Root', order: 0 }),
        folder({ id: 'c', name: 'Child', parent: 'root', order: 0 }),
        folder({ id: 'g', name: 'Grand', parent: 'c', order: 0 }),
        folder({ id: 'o', name: 'Other', order: 1 }),
      ],
    );
    s().deleteFolder('root');
    expect(s().folders.map((f) => f.id)).toEqual(['o']);
    expect(s().prompts.map((p) => p.id)).toEqual(['p4']);
  });

  it('countFolderPrompts считает промпты всего поддерева', () => {
    reset(
      [prompt({ id: 'p1', folder: 'Root' }), prompt({ id: 'p2', folder: 'Child' }), prompt({ id: 'p3', folder: 'Other' })],
      [
        folder({ id: 'root', name: 'Root' }),
        folder({ id: 'c', name: 'Child', parent: 'root' }),
        folder({ id: 'o', name: 'Other', order: 1 }),
      ],
    );
    expect(s().countFolderPrompts('root')).toBe(2);
    expect(s().countFolderPrompts('o')).toBe(1);
  });
});

describe('moveFolderUp / moveFolderDown (§3.2)', () => {
  const three = () =>
    reset(
      [],
      [
        folder({ id: 'a', name: 'A', order: 0 }),
        folder({ id: 'b', name: 'B', order: 1 }),
        folder({ id: 'c', name: 'C', order: 2 }),
      ],
    );

  it('перемещает вверх только среди сиблингов', () => {
    three();
    s().moveFolderUp('c');
    const order = s().folders.slice().sort((x, y) => x.order - y.order).map((f) => f.id);
    expect(order).toEqual(['a', 'c', 'b']);
  });

  it('перемещает вниз', () => {
    three();
    s().moveFolderDown('a');
    const order = s().folders.slice().sort((x, y) => x.order - y.order).map((f) => f.id);
    expect(order).toEqual(['b', 'a', 'c']);
  });

  it('no-op на границах списка (идемпотентность)', () => {
    three();
    s().moveFolderUp('a');
    s().moveFolderUp('a');
    expect(s().folders.slice().sort((x, y) => x.order - y.order).map((f) => f.id)).toEqual(['a', 'b', 'c']);
    s().moveFolderDown('c');
    s().moveFolderDown('c');
    expect(s().folders.slice().sort((x, y) => x.order - y.order).map((f) => f.id)).toEqual(['a', 'b', 'c']);
  });

  it('не выводит order за пределы группы', () => {
    three();
    s().moveFolderUp('b');
    s().moveFolderDown('b');
    s().moveFolderUp('b');
    expect(s().folders.map((f) => f.order).sort()).toEqual([0, 1, 2]);
  });
});

describe('updatePrompt (§4.1)', () => {
  it('пересчитывает preview по объединённому шаблонному тексту', () => {
    reset([prompt({ id: 'p1', system: 'SYS', context: '', output: 'OUT', useTemplate: true, content: 'старый' })]);
    s().updatePrompt('p1', { context: 'НОВЫЙ КОНТЕКСТ' });
    expect(s().prompts[0].preview).toContain('НОВЫЙ КОНТЕКСТ');
  });

  it('пересчитывает теги при изменении промпта', () => {
    reset([prompt({ id: 'p1', tags: ['a'] })]);
    s().updatePrompt('p1', { tags: ['b', 'c'] });
    expect(s().tags.map((t) => t.name).sort()).toEqual(['b', 'c']);
  });
});

describe('переменные (§4.2)', () => {
  it('setVar записывает значение', () => {
    reset([prompt({ id: 'p1', content: 'Hi {{Name}}' })]);
    s().setVar('p1', 'Name', 'Мир');
    expect(s().prompts[0].vars.Name).toBe('Мир');
  });

  it('pruneVars удаляет значения, которых нет в тексте', () => {
    reset([prompt({ id: 'p1', content: 'Hi {{Name}}', vars: { Name: 'A', Old: 'B' } })]);
    s().pruneVars('p1');
    expect(s().prompts[0].vars).toEqual({ Name: 'A' });
  });

  it('pruneVars работает по объединённому шаблонному тексту', () => {
    reset([
      prompt({ id: 'p1', content: 'x', system: '{{A}}', context: '{{B}}', useTemplate: true, vars: { A: '1', B: '2', C: '3' } }),
    ]);
    s().pruneVars('p1');
    expect(Object.keys(s().prompts[0].vars).sort()).toEqual(['A', 'B']);
    expect(extractVariables(getPromptText(s().prompts[0])).sort()).toEqual(['A', 'B']);
  });
});

describe('updateFolderStyle (§3.4)', () => {
  it('меняет иконку и цвет папки', () => {
    reset([], [folder({ id: 'root', name: 'Root' })]);
    s().updateFolderStyle('root', { icon: 'Rocket', color: '#00FF00' });
    expect(s().folders[0].icon).toBe('Rocket');
    expect(s().folders[0].color).toBe('#00FF00');
  });
});

describe('applyImport (§5.1, §5.2)', () => {
  it('добавляет новые промпты и создаёт отсутствующие папки', () => {
    reset([prompt({ id: 'p1', title: 'Old', folder: 'Dev' })], [folder({ id: 'f', name: 'Dev' })]);
    const incoming = [prompt({ id: 'i1', title: 'New', folder: 'Marketing' })];
    const res = s().applyImport(incoming, [], [folder({ id: 'nf', name: 'Marketing', order: 1 })]);
    expect(res.imported).toBe(1);
    expect(res.foldersCreated).toBe(1);
    expect(s().folders.map((f) => f.name).sort()).toEqual(['Dev', 'Marketing']);
  });

  it('не создаёт дубли существующих папок', () => {
    reset([], [folder({ id: 'f', name: 'Dev' })]);
    const res = s().applyImport([], [], [folder({ id: 'x', name: 'Dev' })]);
    expect(res.foldersCreated).toBe(0);
    expect(s().folders).toHaveLength(1);
  });

  it('учитывает выбранное действие при конфликте', () => {
    reset([prompt({ id: 'e1', title: 'Same', folder: 'Dev', content: 'старый' })], [folder({ id: 'f', name: 'Dev' })]);
    const incoming = [prompt({ id: 'i1', title: 'Same', folder: 'Dev', content: 'новый' })];
    const conflicts = detectConflicts(incoming, s().prompts);
    conflicts[0].action = 'overwrite';
    const res = s().applyImport(incoming, conflicts, []);
    expect(res.replaced).toBe(1);
    expect(s().prompts[0].content).toBe('новый');
  });

  it('пересчитывает теги после импорта', () => {
    reset([], []);
    s().applyImport([prompt({ id: 'i1', tags: ['imported'] })], [], []);
    expect(s().tags.map((t) => t.name)).toEqual(['imported']);
  });
});

describe('промпты (§4.3)', () => {
  it('createPrompt даёт уникальный id при быстрых вызовах подряд', () => {
    reset();
    const ids = [s().createPrompt('Dev'), s().createPrompt('Dev'), s().createPrompt('Dev')];
    expect(new Set(ids).size).toBe(3);
  });

  it('duplicatePrompt создаёт копию с новым id', () => {
    reset([prompt({ id: 'p1', title: 'Orig' })]);
    s().duplicatePrompt('p1');
    const titles = s().prompts.map((p) => p.title);
    expect(titles).toContain('Orig');
    expect(titles).toContain('Orig (копия)');
    expect(new Set(s().prompts.map((p) => p.id)).size).toBe(2);
  });

  it('renamePrompt обновляет заголовок и путь', () => {
    reset([prompt({ id: 'p1', title: 'Old', folder: 'Dev', path: 'Dev/Old' })]);
    s().renamePrompt('p1', 'New');
    expect(s().prompts[0].title).toBe('New');
    expect(s().prompts[0].path).toBe('Dev/New');
  });
});

// ============ Полная редакторская доступность (ЦЕЛЬ 2, §6.2 ТЗ) ============

describe('миграция v2→v3 (migratePersisted)', () => {
  it('проставляет дефолты новых полей папок без потери данных', () => {
    const migrated = migratePersisted(
      {
        prompts: [
          {
            id: 1,
            title: 'T',
            content: 'x',
            folder: 'Dev',
            vars: {},
            starred: false,
            createdAt: '2026-01-01T00:00:00Z',
            updatedAt: '2026-01-01T00:00:00Z',
          },
        ],
        folders: [{ id: 'f1', name: 'Dev', parent: null, children: [], order: 0 }],
        selectedFolderId: 'all',
      },
      2,
    );
    const f = migrated.folders[0];
    expect(f.name).toBe('Dev');
    // дефолты v3
    expect(f.iconColor).toBe('#FFFFFF');
    expect(f.background).toBe('transparent');
    expect(f.isPinned).toBe(false);
    expect(f.isExpanded).toBe(true);
    expect(f.metadata).toEqual({});
    // старые поля сохранены
    expect(f.icon).toBe('Folder');
    // числовой id промпта → строка
    expect(migrated.prompts[0].id).toBe('1');
    expect(migrated.prompts[0].folder).toBe('Dev');
  });
});

describe('updateFolder (полная редакция)', () => {
  it('обновляет все поля, доступные при создании, включая новые', () => {
    reset([prompt({ id: 'p1', folder: 'Dev' })], [folder({ id: 'f1', name: 'Dev' })]);
    s().updateFolder('f1', {
      name: 'Dev2',
      icon: 'Code2',
      color: '#123456',
      iconColor: '#FEDCBA',
      background: '#001122',
      isPinned: true,
      isExpanded: false,
      metadata: { custom: 1 },
    });
    const f = s().folders[0];
    expect(f.name).toBe('Dev2');
    expect(f.icon).toBe('Code2');
    expect(f.color).toBe('#123456');
    expect(f.iconColor).toBe('#FEDCBA');
    expect(f.background).toBe('#001122');
    expect(f.isPinned).toBe(true);
    expect(f.isExpanded).toBe(false);
    expect(f.metadata).toEqual({ custom: 1 });
  });

  it('игнорирует смену parent на собственного потомка (защита от цикла)', () => {
    s().createFolder('Root');
    const rootId = s().folders.find((f) => f.name === 'Root')!.id;
    s().createFolder('Child', { parent: rootId });
    s().updateFolder(rootId, { parent: s().folders.find((f) => f.name === 'Child')!.id });
    expect(s().folders.find((f) => f.id === rootId)!.parent).toBeNull();
  });

  it('обновляет prompt.folder при переименовании через updateFolder', () => {
    reset([prompt({ id: 'p1', folder: 'Dev' })], [folder({ id: 'f1', name: 'Dev' })]);
    s().updateFolder('f1', { name: 'DevX' });
    expect(s().prompts[0].folder).toBe('DevX');
  });
});

describe('moveFolder (свободное перемещение)', () => {
  it('переносит папку под другую (в конец списка сиблингов)', () => {
    s().createFolder('A');
    s().createFolder('B');
    const a = s().folders.find((f) => f.name === 'A')!.id;
    const b = s().folders.find((f) => f.name === 'B')!.id;
    s().moveFolder(a, b);
    expect(s().folders.find((f) => f.id === a)!.parent).toBe(b);
    // children родителя перестроен
    expect(s().folders.find((f) => f.id === b)!.children).toContain(a);
  });

  it('задаёт порядок при переносе (newOrder)', () => {
    s().createFolder('A');
    const a = s().folders.find((f) => f.name === 'A')!.id;
    s().createFolder('C', { parent: a });
    s().createFolder('D', { parent: a });
    const d = s().folders.find((f) => f.name === 'D')!.id;
    s().moveFolder(d, a, 0);
    const sibs = s()
      .folders.filter((f) => f.parent === a)
      .sort((x, y) => x.order - y.order);
    expect(sibs[0].name).toBe('D');
    expect(sibs[1].name).toBe('C');
  });

  it('запрещает вложение папки в собственную (id)', () => {
    s().createFolder('A');
    const a = s().folders.find((f) => f.name === 'A')!.id;
    s().moveFolder(a, a);
    expect(s().folders.find((f) => f.id === a)!.parent).toBeNull();
  });

  it('запрещает вложение папки в её потомка (цикл)', () => {
    s().createFolder('Root');
    const rootId = s().folders.find((f) => f.name === 'Root')!.id;
    s().createFolder('Child', { parent: rootId });
    s().moveFolder(rootId, s().folders.find((f) => f.name === 'Child')!.id);
    expect(s().folders.find((f) => f.id === rootId)!.parent).toBeNull();
  });

  it('переносит поддерево целиком (дети следуют за папкой)', () => {
    s().createFolder('A');
    const a = s().folders.find((f) => f.name === 'A')!.id;
    s().createFolder('A1', { parent: a });
    s().createFolder('B');
    const b = s().folders.find((f) => f.name === 'B')!.id;
    s().moveFolder(a, b);
    const a1 = s().folders.find((f) => f.name === 'A1')!;
    expect(a1.parent).toBe(a);
    expect(s().folders.find((f) => f.id === a)!.parent).toBe(b);
  });
});

describe('reorderFolders (консистентность order и children)', () => {
  it('переставляет сиблингов и синхронизирует order', () => {
    s().createFolder('A');
    s().createFolder('B');
    s().createFolder('C');
    const ids = s().folders.map((f) => f.id);
    s().reorderFolders(null, [ids[2], ids[0], ids[1]]);
    const names = s().folders.sort((a, b) => a.order - b.order).map((f) => f.name);
    expect(names).toEqual(['C', 'A', 'B']);
    expect(s().folders.find((f) => f.id === ids[2])!.order).toBe(0);
  });

  it('не трогает папки другого родителя', () => {
    s().createFolder('P');
    const p = s().folders.find((f) => f.name === 'P')!.id;
    s().createFolder('X', { parent: p });
    s().createFolder('Y');
    const x = s().folders.find((f) => f.name === 'X')!.id;
    s().reorderFolders(null, [s().folders.find((f) => f.name === 'Y')!.id, x]);
    // X остался под P со своим order
    const xAfter = s().folders.find((f) => f.id === x)!;
    expect(xAfter.parent).toBe(p);
  });
});

describe('deleteFolder: promote vs cascade', () => {
  it('promote: дети и промпты поднимаются в родителя, сама папка удаляется', () => {
    s().createFolder('Root');
    const rootId = s().folders.find((f) => f.name === 'Root')!.id;
    s().createFolder('Child', { parent: rootId });
    reset([prompt({ id: 'p1', folder: 'Child' })], s().folders);
    s().deleteFolder(s().folders.find((f) => f.name === 'Child')!.id, 'promote');
    expect(s().folders.some((f) => f.name === 'Child')).toBe(false);
    expect(s().prompts[0].folder).toBe('Root'); // поднят в родителя
    expect(s().folders.some((f) => f.name === 'Root')).toBe(true);
  });

  it('cascade: удаляет поддерево вместе с промптами', () => {
    s().createFolder('Root');
    const rootId = s().folders.find((f) => f.name === 'Root')!.id;
    s().createFolder('Child', { parent: rootId });
    reset([prompt({ id: 'p1', folder: 'Child' })], s().folders);
    s().deleteFolder(s().folders.find((f) => f.name === 'Child')!.id, 'cascade');
    expect(s().folders.some((f) => f.name === 'Child')).toBe(false);
    expect(s().prompts).toHaveLength(0); // промпт удалён
  });
});

describe('movePrompt / bulkMovePrompts / reorderPrompts', () => {
  it('movePrompt переносит промпт в другую папку (по имени) с order', () => {
    s().createFolder('A');
    s().createFolder('B');
    reset([prompt({ id: 'p1', folder: 'A' })], s().folders);
    s().movePrompt('p1', 'B', 0);
    expect(s().prompts[0].folder).toBe('B');
    expect(s().prompts[0].order).toBe(0);
  });

  it('bulkMovePrompts переносит набор промптов', () => {
    s().createFolder('A');
    s().createFolder('B');
    reset([prompt({ id: 'p1', folder: 'A' }), prompt({ id: 'p2', folder: 'A' })], s().folders);
    s().bulkMovePrompts(['p1', 'p2'], 'B');
    expect(s().prompts.every((p) => p.folder === 'B')).toBe(true);
  });

  it('reorderPrompts выставляет order по переданному списку', () => {
    reset(
      [prompt({ id: 'p1', folder: 'A' }), prompt({ id: 'p2', folder: 'A' })],
      [folder({ id: 'fA', name: 'A' })],
    );
    s().reorderPrompts('A', ['p2', 'p1']);
    expect(s().prompts.find((p) => p.id === 'p2')!.order).toBe(0);
    expect(s().prompts.find((p) => p.id === 'p1')!.order).toBe(1);
  });
});

describe('duplicateFolder (глубокая копия поддерева)', () => {
  it('копирует папку, подпапку и промпты с новыми id', () => {
    s().createFolder('Root');
    const rootId = s().folders.find((f) => f.name === 'Root')!.id;
    s().createFolder('Sub', { parent: rootId });
    reset([prompt({ id: 'p1', folder: 'Root' })], s().folders);
    const before = s().folders.length;
    s().duplicateFolder(rootId);
    const copy = s().folders.find((f) => f.name === 'Root (копия)');
    expect(copy).toBeDefined();
    expect(s().folders.length).toBe(before + 2); // копия корня + копия Sub
    // подпапка скопирована и привязана к копии
    const subCopy = s().folders.find((f) => f.name === 'Sub' && f.parent === copy!.id);
    expect(subCopy).toBeDefined();
    // промпт скопирован в новую папку, оригинал на месте
    expect(s().prompts.filter((p) => p.folder === 'Root (копия)')).toHaveLength(1);
    expect(s().prompts.filter((p) => p.folder === 'Root')).toHaveLength(1);
    // id копии отличаются от оригинала
    expect(copy!.id).not.toBe(rootId);
  });
});

describe('toggleFolderPin / toggleFolderExpanded / updatePromptAppearance', () => {
  it('toggleFolderPin переключает закрепление', () => {
    s().createFolder('A');
    const a = s().folders.find((f) => f.name === 'A')!.id;
    s().toggleFolderPin(a);
    expect(s().folders.find((f) => f.id === a)!.isPinned).toBe(true);
    s().toggleFolderPin(a);
    expect(s().folders.find((f) => f.id === a)!.isPinned).toBe(false);
  });

  it('toggleFolderExpanded переключает раскрытость (дефолт true)', () => {
    s().createFolder('A');
    const a = s().folders.find((f) => f.name === 'A')!.id;
    s().toggleFolderExpanded(a);
    expect(s().folders.find((f) => f.id === a)!.isExpanded).toBe(false);
  });

  it('updatePromptAppearance обновляет внешние поля промпта', () => {
    reset([prompt({ id: 'p1', folder: 'A' })], [folder({ id: 'f1', name: 'A' })]);
    s().updatePromptAppearance('p1', {
      icon: 'Zap',
      color: '#123456',
      background: '#000000',
      isPinned: true,
    });
    const p = s().prompts[0];
    expect(p.icon).toBe('Zap');
    expect(p.color).toBe('#123456');
    expect(p.background).toBe('#000000');
    expect(p.isPinned).toBe(true);
  });
});
