import { describe, it, expect, beforeEach } from 'vitest';
import { usePromtovaStore } from './usePromtovaStore';
import { normalizeFolders } from '../utils/folders';
import { promptTextForCopy } from '../utils/copy';
import type { Folder, Prompt } from '../shared/types';

const prompt = (over: Partial<Prompt> = {}): Prompt => ({
  id: 'p1',
  title: 'T',
  tags: [],
  preview: '',
  path: 'Dev/T',
  content: 'Сайт: {{site}}, условие: {{cond}}',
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

const reset = () => {
  usePromtovaStore.setState({
    prompts: [
      prompt({ vars: { site: '  "example.com" ', cond: ' «текст  условия» ' } }),
    ],
    folders: normalizeFolders([folder()]),
    tags: [],
    versions: [],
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
};

const s = () => usePromtovaStore.getState();

beforeEach(() => reset());

describe('adaptVars / clearVars', () => {
  it('adaptVars приводит значения в порядок и возвращает число изменённых', () => {
    const changed = s().adaptVars('p1');
    expect(changed).toBe(2);
    expect(s().prompts[0].vars).toEqual({
      site: 'https://example.com',
      cond: 'текст условия',
    });
    // повторная адаптация ничего не меняет
    expect(s().adaptVars('p1')).toBe(0);
  });

  it('адаптированные значения подставляются при копировании; шаблон — без подстановки', () => {
    s().adaptVars('p1');
    const p = s().prompts[0];
    expect(promptTextForCopy(p, true)).toBe('Сайт: https://example.com, условие: текст условия');
    expect(promptTextForCopy(p, false)).toBe('Сайт: {{site}}, условие: {{cond}}');
  });

  it('clearVars полностью очищает значения; копирование с данными оставляет {{переменные}}', () => {
    s().clearVars('p1');
    expect(s().prompts[0].vars).toEqual({});
    const p = s().prompts[0];
    // пустые переменные при подстановке сохраняются как плейсхолдеры
    expect(promptTextForCopy(p, true)).toBe('Сайт: {{site}}, условие: {{cond}}');
    expect(promptTextForCopy(p, false)).toBe('Сайт: {{site}}, условие: {{cond}}');
  });

  it('adaptVars/clearVars для несуществующего промпта безопасны', () => {
    expect(s().adaptVars('nope')).toBe(0);
    s().clearVars('nope');
    expect(s().prompts[0].vars.site).toBe('  "example.com" ');
  });
});
