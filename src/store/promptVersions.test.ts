import { describe, it, expect, beforeEach } from 'vitest';
import { usePromtovaStore, migratePersisted } from './usePromtovaStore';
import { normalizeFolders } from '../utils/folders';
import { detectConflicts } from '../utils/importExport';
import { createPromptVersion } from '../utils/promptVersions';
import type { Folder, Prompt } from '../shared/types';

const prompt = (over: Partial<Prompt> = {}): Prompt => ({
  id: 'p1',
  title: 'T',
  tags: [],
  preview: '',
  path: 'Dev/T',
  content: 'original',
  vars: {},
  starred: false,
  folder: 'Dev',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
  usageCount: 5,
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

const reset = (prompts: Prompt[] = [prompt()], folders: Folder[] = [folder()]) => {
  usePromtovaStore.setState({
    prompts,
    folders: normalizeFolders(folders),
    tags: [],
    versions: [],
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
  // Сброс сессии авто-версионирования между тестами
  usePromtovaStore.getState().selectPrompt(prompts[0]?.id ?? null);
};

const s = () => usePromtovaStore.getState();
const versionsOf = (id: string) => s().versions.filter((v) => v.promptId === id);

beforeEach(() => reset());

describe('авто-снапшот при правке (updatePrompt)', () => {
  it('создаёт одну версию на сессию, а не на каждое изменение', () => {
    s().updatePrompt('p1', { content: 'edit 1' });
    s().updatePrompt('p1', { content: 'edit 2' });
    s().updatePrompt('p1', { content: 'edit 3' });
    const versions = versionsOf('p1');
    expect(versions).toHaveLength(1);
    expect(versions[0].snapshot.content).toBe('original');
    expect(versions[0].version).toBe(1);
  });

  it('после смены промпта новая сессия снова снапшотит', () => {
    reset([prompt(), prompt({ id: 'p2', title: 'T2', path: 'Dev/T2' })]);
    s().selectPrompt('p1');
    s().updatePrompt('p1', { content: 'a' });
    s().selectPrompt('p2');
    s().updatePrompt('p2', { content: 'b' });
    s().selectPrompt('p1');
    s().updatePrompt('p1', { content: 'c' });
    expect(versionsOf('p1')).toHaveLength(2);
    expect(versionsOf('p1')[1].snapshot.content).toBe('a');
    expect(versionsOf('p2')).toHaveLength(1);
  });
});

describe('saveVersion / restoreVersion / deleteVersion', () => {
  it('saveVersion сохраняет ручной снимок и дедуплицирует неизменное состояние', () => {
    const v = s().saveVersion('p1', 'ручная');
    expect(v?.version).toBe(1);
    expect(v?.note).toBe('ручная');
    const again = s().saveVersion('p1');
    expect(again?.id).toBe(v?.id);
    expect(versionsOf('p1')).toHaveLength(1);
  });

  it('restore возвращает контент, сохраняет id/usageCount и делает страховочный снимок', () => {
    s().saveVersion('p1'); // v1 = original
    s().updatePrompt('p1', { content: 'broken' });
    // updatePrompt после ручного saveVersion не дублирует v1 (сессия помечена)
    expect(versionsOf('p1')).toHaveLength(1);

    expect(s().restoreVersion('p1', versionsOf('p1')[0].id)).toBe(true);
    const restored = s().prompts.find((p) => p.id === 'p1')!;
    expect(restored.content).toBe('original');
    expect(restored.usageCount).toBe(5);
    // страховочный снимок 'broken' добавлен перед восстановлением
    const versions = versionsOf('p1');
    expect(versions).toHaveLength(2);
    expect(versions[versions.length - 1].snapshot.content).toBe('broken');
    expect(versions[versions.length - 1].note).toContain('Перед восстановлением');
  });

  it('restore неизвестной версии возвращает false и ничего не меняет', () => {
    expect(s().restoreVersion('p1', 'nope')).toBe(false);
    expect(s().prompts[0].content).toBe('original');
    expect(s().versions).toHaveLength(0);
  });

  it('deleteVersion удаляет запись; deletePrompt уносит историю с промптом', () => {
    const v = s().saveVersion('p1')!;
    s().deleteVersion('p1', v.id);
    expect(versionsOf('p1')).toHaveLength(0);
    s().saveVersion('p1');
    s().deletePrompt('p1');
    expect(versionsOf('p1')).toHaveLength(0);
  });
});

describe('импорт версий в applyImport', () => {
  it('привязывает версии к финальному id промпта и перенумеровывает при коллизии id', () => {
    const incoming = prompt({ id: 'inc1', title: 'Imported', path: 'Dev/Imported', content: 'imp' });
    const vA = { ...createPromptVersion(incoming, []), id: 'dup' };
    const vB = { ...createPromptVersion(incoming, [], 'second'), id: 'dup' };
    reset([], [folder()]);
    const res = s().applyImport([incoming], detectConflicts([incoming], []), [], [vA, vB]);
    expect(res.imported).toBe(1);
    const final = s().prompts.find((p) => p.title === 'Imported')!;
    expect(final.id).not.toBe('inc1'); // applyMerge выдаёт новый id
    const versions = s().versions;
    expect(versions).toHaveLength(2);
    expect(versions.every((v) => v.promptId === final.id)).toBe(true);
    expect(new Set(versions.map((v) => v.id)).size).toBe(2);
    expect(versions.map((v) => v.version)).toEqual([1, 2]);
  });
});

describe('миграция персиста v3→v4', () => {
  it('данные без versions получают пустую историю', () => {
    const migrated = migratePersisted(
      {
        prompts: [prompt()],
        folders: [folder()],
        selectedFolderId: 'all',
      },
      3,
    );
    expect(migrated.versions).toEqual([]);
  });

  it('сохранённые версии проходят нормализацию', () => {
    const v = createPromptVersion(prompt(), []);
    const migrated = migratePersisted(
      { prompts: [prompt()], folders: [folder()], versions: [v, { broken: true }] },
      3,
    );
    expect(migrated.versions).toHaveLength(1);
    expect(migrated.versions[0].snapshot.content).toBe('original');
  });
});
