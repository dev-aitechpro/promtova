import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  CustomTheme,
  EditorMode,
  Folder,
  Prompt,
  PromptId,
  PromptSource,
  PromptVersion,
  ResourceItem,
  ResourceKind,
  SortKey,
  Tag,
} from '../shared/types';
import { seedFolders, seedPrompts } from './seedData';
import { createDebouncedPersistStorage } from '../storage/nativeStorage';
import { adaptVariableValue, extractVariables, getPromptText, newId } from '../utils/promtova';
import { getDescendantIds, getSiblings, normalizeFolders } from '../utils/folders';
import {
  applyMerge,
  conflictKey,
  normalizeFolder,
  normalizePrompt,
  normalizePromptVersion,
  type MergeConflict,
  type ParsedImport,
} from '../utils/importExport';
import {
  capPromptVersions,
  createPromptVersion,
  nextVersionNumber,
  restorePromptFromSnapshot,
  snapshotPrompt,
  snapshotsEqual,
} from '../utils/promptVersions';
import { normalizeResourceCommand } from '../utils/resourceCommands';
import { seedResources } from './seedResources';
import { seedPromptSources } from './seedSources';
import { parsePromptCollection } from '../utils/promptCollection';
import { mergeSyncedPrompts, COLLECTIONS_FOLDER } from '../utils/promptSync';
import { fetchGithubFile, fetchGithubTreePrompts, parseGithubRepoInput } from '../utils/githubFetch';
import { isNewYearSeason } from '../utils/seasonal';

/**
 * Промпты, уже получившие авто-снапшот версии в текущей «сессии правок»
 * (сессия сбрасывается при смене выбранного промпта). Без этого каждое
 * нажатие клавиши в редакторе плодило бы отдельную версию (идея из PR #1
 * форка dzemitryagent: один pre-change снапшот на сессию редактирования).
 */
const versionedInSession = new Set<PromptId>();

export type { CustomTheme };

const recomputeTags = (prompts: Prompt[]): Tag[] => {
  const map = new Map<string, number>();
  prompts.forEach((p) => {
    p.tags.forEach((t) => map.set(t, (map.get(t) || 0) + 1));
  });
  return Array.from(map.entries())
    .map(([name, count]) => ({ id: name.toLowerCase(), name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ru'));
};

const makePreview = (text: string) =>
  text.replace(/[#*`>_\-[\]]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);

// ============= «Склад полезностей»: сиды и нормализация =============
const RESOURCE_KINDS: ResourceKind[] = ['link', 'skill', 'plugin', 'extension', 'project'];

export { seedResources };

/** Приводит сохранённую запись «Склада» к ResourceItem; битые — в null. */
export const normalizeResource = (raw: unknown): ResourceItem | null => {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const name = typeof r.name === 'string' ? r.name.trim() : '';
  if (!name) return null;
  const kind = RESOURCE_KINDS.includes(r.kind as ResourceKind) ? (r.kind as ResourceKind) : 'link';
  const commands = (Array.isArray(r.commands) ? r.commands : [])
    .filter((c): c is Record<string, unknown> => !!c && typeof c === 'object')
    .map((c) => ({
      command: typeof c.command === 'string' ? c.command.trim() : '',
      description: typeof c.description === 'string' ? c.description : '',
    }))
    .filter((c) => c.command.startsWith('/'));
  return {
    id: typeof r.id === 'string' && r.id ? r.id : newId(),
    name,
    url: typeof r.url === 'string' ? r.url : '',
    kind,
    description: typeof r.description === 'string' ? r.description : '',
    category: typeof r.category === 'string' && r.category.trim() ? r.category.trim() : undefined,
    commands,
    createdAt: typeof r.createdAt === 'string' ? r.createdAt : new Date().toISOString(),
  };
};

export interface CreateFolderOptions {
  parent?: string | null;
  icon?: string;
  color?: string;
}

/** Переупорядочивает сиблингов и перенумеровывает `order` (идемпотентно). */
const reorderSiblings = (
  folders: Folder[],
  parent: string | null,
  from: number,
  to: number,
): Folder[] => {
  const sibs = getSiblings(folders, parent);
  if (from < 0 || from >= sibs.length) return folders;
  if (to < 0 || to >= sibs.length) return folders;
  const arr = [...sibs];
  const [moved] = arr.splice(from, 1);
  arr.splice(to, 0, moved);
  const orderById = new Map(arr.map((f, i) => [f.id, i]));
  return folders.map((f) => (orderById.has(f.id) ? { ...f, order: orderById.get(f.id)! } : f));
};

/**
 * Миграция данных старых версий (§3.6, §4.3):
 *  - числовые id промптов → строки, названия папок → id;
 *  - v2 → v3: дефолты новых полей папок (iconColor/background/isPinned/isExpanded/metadata)
 *    проставляются через `normalizeFolder`; поля не удаляются и не переименовываются.
 * Вынесена из persist-конфига для тестируемости.
 */
const SOURCE_FORMATS: PromptSource['format'][] = ['auto', 'csv', 'table', 'sections', 'codeblocks'];

/** Приводит сохранённый источник коллекции к PromptSource; битые — в null. */
export const normalizePromptSource = (raw: unknown): PromptSource | null => {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const repo = typeof r.repo === 'string' ? r.repo.trim() : '';
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) return null;
  const str = (v: unknown, fb = '') => (typeof v === 'string' ? v : fb);
  return {
    id: typeof r.id === 'string' && r.id ? r.id : newId(),
    name: str(r.name, repo),
    repo,
    url: str(r.url, `https://github.com/${repo}`),
    filePath: str(r.filePath, 'README.md') || 'README.md',
    format: SOURCE_FORMATS.includes(r.format as PromptSource['format'])
      ? (r.format as PromptSource['format'])
      : 'auto',
    category: str(r.category),
    enabled: r.enabled !== false,
    createdAt: str(r.createdAt) || new Date().toISOString(),
    lastSyncAt: typeof r.lastSyncAt === 'string' ? r.lastSyncAt : undefined,
    lastError: typeof r.lastError === 'string' ? r.lastError : undefined,
    lastResult: typeof r.lastResult === 'string' ? r.lastResult : undefined,
    lastImported:
      typeof r.lastImported === 'number' && Number.isFinite(r.lastImported) ? r.lastImported : undefined,
  };
};

export interface SyncOutcome {
  added: number;
  updated: number;
  skippedEdited: number;
  errors: string[];
}

export const migratePersisted = (
  persisted: unknown,
  version: number,
): {
  prompts: Prompt[];
  folders: Folder[];
  versions: PromptVersion[];
  resources: ResourceItem[];
  promptSources: PromptSource[];
  selectedFolderId: string;
  editorMode: EditorMode;
  sortBy: SortKey;
  autosave: boolean;
  editorFontSize: number;
} => {
  const p = (persisted ?? {}) as Record<string, unknown>;
  const prompts = (Array.isArray(p.prompts) ? p.prompts : [])
    .map((x) => normalizePrompt(x))
    .filter((x): x is Prompt => x !== null);
  const folders = normalizeFolders(
    (Array.isArray(p.folders) ? p.folders : [])
      .map(normalizeFolder)
      .filter((x): x is Folder => x !== null),
  );

  // v1 хранил в selectedFolder НАЗВАНИЕ папки — переводим в id
  let selectedFolderId = typeof p.selectedFolder === 'string' ? p.selectedFolder : 'all';
  if (version < 2 && selectedFolderId !== 'all' && selectedFolderId !== 'starred') {
    selectedFolderId = folders.find((f) => f.name === selectedFolderId)?.id ?? 'all';
  }

  // v4: история версий промтов (отсутствует в данных ≤v3 → пустой массив).
  const versions = (Array.isArray(p.versions) ? p.versions : [])
    .map(normalizePromptVersion)
    .filter((v): v is PromptVersion => v !== null);

  // v5: «Склад полезностей». Поля ещё нет (данные ≤v4) → сиды из каталога.
  // v6: база каталогов расширена (329 позиций) — при миграции с ≤v5 домёрживаем
  // недостающие сиды в существующий список (по URL или имени); правки
  // пользователя не затираются. С v6 миграции сидов больше не будет.
  const parsedResources = Array.isArray(p.resources)
    ? (p.resources as unknown[]).map(normalizeResource).filter((r): r is ResourceItem => r !== null)
    : [];
  let resources = parsedResources;
  if (version < 6) {
    const normUrl = (u: string) =>
      u.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const seenUrls = new Set(parsedResources.map((r) => normUrl(r.url)));
    const seenNames = new Set(parsedResources.map((r) => r.name.trim().toLowerCase()));
    resources = [...parsedResources];
    for (const seed of seedResources) {
      if (seenUrls.has(normUrl(seed.url)) || seenNames.has(seed.name.trim().toLowerCase())) continue;
      resources.push({ ...seed, commands: seed.commands.map((c) => ({ ...c })) });
    }
  } else if (version < 7) {
    // v7: сиды получили команды из README репозиториев. В существующие карточки
    // домёрживаем только недостающие команды (и пустые описания тех же команд);
    // отсутствующие карточки НЕ воскрешаем, пользовательские правки не трогаем.
    const normUrl = (u: string) =>
      u.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const seedByUrl = new Map(seedResources.map((s) => [normUrl(s.url), s]));
    const seedByName = new Map(seedResources.map((s) => [s.name.trim().toLowerCase(), s]));
    resources = parsedResources.map((r) => {
      const seed = seedByUrl.get(normUrl(r.url)) ?? seedByName.get(r.name.trim().toLowerCase());
      if (!seed || !seed.commands.length) return r;
      const byCmd = new Map(r.commands.map((c) => [c.command.toLowerCase(), { ...c }]));
      let changed = false;
      for (const sc of seed.commands) {
        const key = sc.command.toLowerCase();
        const existing = byCmd.get(key);
        if (!existing) {
          byCmd.set(key, { ...sc });
          changed = true;
        } else if (!existing.description && sc.description) {
          existing.description = sc.description;
          changed = true;
        }
      }
      return changed ? { ...r, commands: [...byCmd.values()] } : r;
    });
  }

  // v8: источники коллекций GitHub + папка «Коллекции GitHub» для синкнутых промтов.
  const parsedSources = Array.isArray(p.promptSources)
    ? (p.promptSources as unknown[])
        .map(normalizePromptSource)
        .filter((s): s is PromptSource => s !== null)
    : seedPromptSources;
  // v9: многофайловые коллекции переезжают на tree-синк; сброс lastSyncAt
  // заставляет автосинк при старте перетянуть их целиком.
  const promptSources =
    version < 9
      ? parsedSources.map((s) => {
          if (s.id === 'src-agency-agents' || s.id === 'src-system-prompts-leaks' || s.id === 'src-l1b3rt4s') {
            return { ...s, format: 'tree' as const, filePath: s.filePath === 'README.md' ? '' : s.filePath, lastSyncAt: undefined };
          }
          if (s.id === 'src-chatgpt-dan') {
            return { ...s, format: 'details' as const, lastSyncAt: undefined };
          }
          return s;
        })
      : parsedSources;
  const baseFolders = folders.length ? folders : normalizeFolders(seedFolders);
  const foldersWithCollections =
    version < 8 && !baseFolders.some((f) => f.name === COLLECTIONS_FOLDER)
      ? normalizeFolders([
          ...baseFolders,
          {
            id: 'folder-github-collections',
            name: COLLECTIONS_FOLDER,
            parent: null,
            children: [],
            icon: 'Globe',
            color: '#FF6B35',
            order: baseFolders.length,
          },
        ])
      : baseFolders;

  return {
    prompts: prompts.length ? prompts : seedPrompts,
    folders: foldersWithCollections,
    versions,
    resources,
    promptSources,
    selectedFolderId,
    editorMode: (p.editorMode as EditorMode) ?? 'edit',
    sortBy: (p.sortBy as SortKey) ?? 'updated',
    autosave: p.autosave !== false,
    editorFontSize:
      typeof p.editorFontSize === 'number' ? Math.min(20, Math.max(10, p.editorFontSize)) : 13,
  };
};

interface PromtovaState {
  prompts: Prompt[];
  folders: Folder[];
  tags: Tag[];
  versions: PromptVersion[];
  resources: ResourceItem[];
  promptSources: PromptSource[];
  selectedPromptId: PromptId | null;
  selectedFolderId: string; // 'all' | 'starred' | id папки
  searchQuery: string;
  activeTagFilters: string[];
  editorMode: EditorMode;
  sortBy: SortKey;
  isDirty: boolean;
  lastSavedAt: string | null;

  // Настройки редактора (§8.3)
  autosave: boolean;
  editorFontSize: number;

  // CRUD промптов
  selectPrompt: (id: PromptId | null) => void;
  createPrompt: (folder?: string) => PromptId;
  updatePrompt: (id: PromptId, patch: Partial<Prompt>) => void;
  deletePrompt: (id: PromptId) => void;
  duplicatePrompt: (id: PromptId) => void;
  renamePrompt: (id: PromptId, title: string) => void;
  toggleStar: (id: PromptId) => void;
  incrementUsage: (id: PromptId) => void;

  // История версий (из PR #1 форка dzemitryagent, адаптировано под монолитный стор)
  saveVersion: (id: PromptId, note?: string) => PromptVersion | null;
  restoreVersion: (promptId: PromptId, versionId: string) => boolean;
  deleteVersion: (promptId: PromptId, versionId: string) => void;

  // «Склад полезностей»: проекты/ссылки/скиллы с их slash-командами
  addResource: (item: Omit<ResourceItem, 'id' | 'createdAt'>) => ResourceItem;
  deleteResource: (id: string) => void;
  /** Полное редактирование карточки: название/ссылка/тип/описание/команды. */
  updateResource: (
    id: string,
    patch: {
      name: string;
      url: string;
      kind: ResourceKind;
      description: string;
      commands: ResourceItem['commands'];
      category?: string;
    },
  ) => boolean;
  /** Редактирует команду ресурса (сама команда и/или описание — например, перевод). */
  updateResourceCommand: (
    resourceId: string,
    index: number,
    patch: { command?: string; description?: string },
  ) => boolean;
  /** Добавляет команду существующему ресурсу; дубликат с пустым описанием дополняет. */
  addResourceCommand: (resourceId: string, cmd: { command: string; description: string }) => boolean;
  removeResourceCommand: (resourceId: string, index: number) => void;

  // Источники коллекций GitHub: реестр + синк в папку «Коллекции GitHub»
  addPromptSource: (input: { repo: string; filePath?: string; format?: PromptSource['format']; category?: string; name?: string }) => PromptSource | null;
  deletePromptSource: (id: string) => void;
  setPromptSourceEnabled: (id: string, enabled: boolean) => void;
  syncPromptSource: (id: string) => Promise<SyncOutcome & { error?: string }>;
  syncAllPromptSources: () => Promise<SyncOutcome>;

  // Переменные (§4.2)
  setVar: (id: PromptId, key: string, value: string) => void;
  pruneVars: (id: PromptId) => void;
  /** Адаптирует все введённые значения переменных; возвращает число изменённых. */
  adaptVars: (id: PromptId) => number;
  /** Полностью очищает введённые значения переменных промпта. */
  clearVars: (id: PromptId) => void;

  // Папки (§3)
  selectFolder: (folderId: string) => void;
  createFolder: (name: string, opts?: CreateFolderOptions) => void;
  renameFolder: (id: string, newName: string) => void;
  deleteFolder: (id: string, strategy?: 'promote' | 'cascade') => void;
  moveFolderUp: (id: string) => void;
  moveFolderDown: (id: string) => void;
  updateFolderStyle: (id: string, patch: { icon?: string; color?: string }) => void;
  countFolderPrompts: (id: string) => number;

  // Полная редакторская доступность (ЦЕЛЬ 2, §4.4):
  updateFolder: (id: string, patch: Partial<Folder>) => void;
  moveFolder: (id: string, newParent: string | null, newOrder?: number) => void;
  reorderFolders: (parentId: string | null, orderedIds: string[]) => void;
  duplicateFolder: (id: string) => void;
  toggleFolderPin: (id: string) => void;
  toggleFolderExpanded: (id: string) => void;

  // Импорт (§5)
  applyImport: (
    incoming: Prompt[],
    conflicts: MergeConflict[],
    incomingFolders: Folder[],
    incomingVersions?: PromptVersion[],
  ) => { foldersCreated: number; imported: number; skipped: number; replaced: number };

  // Перемещение промпта между папками
  movePromptToFolder: (id: PromptId, folderName: string) => void;

  // Полная редакторская доступность промтов (ЦЕЛЬ 2, §4.4):
  movePrompt: (id: PromptId, newFolderName: string, newOrder?: number) => void;
  bulkMovePrompts: (ids: PromptId[], newFolderName: string) => void;
  reorderPrompts: (folderName: string, orderedIds: PromptId[]) => void;
  updatePromptAppearance: (
    id: PromptId,
    patch: Pick<Prompt, 'icon' | 'color' | 'background' | 'isPinned'>,
  ) => void;

  // Теги
  toggleTagFilter: (tag: string) => void;
  clearTagFilters: () => void;
  addTagToPrompt: (id: PromptId, tag: string) => void;
  removeTagFromPrompt: (id: PromptId, tag: string) => void;

  // UI
  setSearchQuery: (q: string) => void;
  setEditorMode: (m: EditorMode) => void;
  setSortBy: (s: SortKey) => void;
  setDirty: (d: boolean) => void;
  markSaved: () => void;
  setAutosave: (v: boolean) => void;
  setEditorFontSize: (v: number) => void;
}

export const usePromtovaStore = create<PromtovaState>()(
  persist(
    (set, get) => ({
      prompts: seedPrompts,
      folders: normalizeFolders(seedFolders),
      tags: recomputeTags(seedPrompts),
      versions: [],
      resources: seedResources,
      promptSources: seedPromptSources,
      selectedPromptId: 'seed-1',
      selectedFolderId: 'all',
      searchQuery: '',
      activeTagFilters: [],
      editorMode: 'edit',
      sortBy: 'updated',
      isDirty: false,
      lastSavedAt: new Date().toISOString(),
      autosave: true,
      editorFontSize: 13,

      selectPrompt: (id) => {
        versionedInSession.clear();
        set({ selectedPromptId: id, isDirty: false });
      },

      createPrompt: (folder = 'Development') => {
        const id = newId();
        const now = new Date().toISOString();
        const newPrompt: Prompt = {
          id,
          title: 'Новый промпт',
          tags: [],
          preview: '',
          path: `${folder}/Новый промпт`,
          content:
            '# Новый промпт\n\nОпишите здесь ваш промпт…\n\nИспользуйте переменные в формате {{имя_переменной}} для подстановки.\n',
          vars: {},
          starred: false,
          folder,
          createdAt: now,
          updatedAt: now,
          usageCount: 0,
        };
        set((s) => ({ prompts: [newPrompt, ...s.prompts], selectedPromptId: id, isDirty: false }));
        return id;
      },

      updatePrompt: (id, patch) => {
        set((s) => {
          // Авто-снапшот: первая правка промпта в сессии сохраняет его
          // pre-change состояние как версию (не плодим версию на каждый чих).
          let versions = s.versions;
          const preChange = s.prompts.find((p) => p.id === id);
          if (preChange && !versionedInSession.has(id)) {
            versionedInSession.add(id);
            const last = [...s.versions]
              .reverse()
              .find((v) => v.promptId === id);
            if (!last || !snapshotsEqual(last.snapshot, snapshotPrompt(preChange))) {
              versions = capPromptVersions(
                [...s.versions, createPromptVersion(preChange, s.versions)],
                id,
              );
            }
          }
          const prompts = s.prompts.map((p) => {
            if (p.id !== id) return p;
            const next = { ...p, ...patch, updatedAt: new Date().toISOString() };
            // превью считаем по объединённому тексту (шаблонный режим — §4.1)
            if (
              patch.content !== undefined ||
              patch.system !== undefined ||
              patch.context !== undefined ||
              patch.output !== undefined ||
              patch.useTemplate !== undefined
            ) {
              next.preview = makePreview(getPromptText(next));
            }
            return next;
          });
          // Теги — производные от prompt.tags: при правке текста/названия/папки
          // состав тегов не меняется, не гоняем recomputeTags по 6k промтов
          // на каждое нажатие клавиши (и не ломаем identity tags для мемо).
          return {
            prompts,
            tags: patch.tags !== undefined ? recomputeTags(prompts) : s.tags,
            versions,
          };
        });
      },

      saveVersion: (id, note = '') => {
        const s = get();
        const prompt = s.prompts.find((p) => p.id === id);
        if (!prompt) return null;
        const last = [...s.versions].reverse().find((v) => v.promptId === id);
        if (last && snapshotsEqual(last.snapshot, snapshotPrompt(prompt))) return last;
        const version = createPromptVersion(prompt, s.versions, note);
        versionedInSession.add(id);
        set((st) => ({ versions: capPromptVersions([...st.versions, version], id) }));
        return version;
      },

      restoreVersion: (promptId, versionId) => {
        const s = get();
        const prompt = s.prompts.find((p) => p.id === promptId);
        const version = s.versions.find((v) => v.id === versionId && v.promptId === promptId);
        if (!prompt || !version) return false;
        const now = new Date().toISOString();
        const restored = restorePromptFromSnapshot(prompt, version.snapshot);
        restored.updatedAt = now;
        restored.preview = makePreview(getPromptText(restored));
        // Страховочный снапшот текущего состояния — откат самого отката.
        const last = [...s.versions].reverse().find((v) => v.promptId === promptId);
        const safety =
          last && snapshotsEqual(last.snapshot, snapshotPrompt(prompt))
            ? s.versions
            : capPromptVersions(
                [...s.versions, createPromptVersion(prompt, s.versions, 'Перед восстановлением', now)],
                promptId,
              );
        const prompts = s.prompts.map((p) => (p.id === promptId ? restored : p));
        versionedInSession.delete(promptId);
        set({ prompts, tags: recomputeTags(prompts), versions: safety });
        return true;
      },

      deleteVersion: (promptId, versionId) => {
        set((st) => ({
          versions: st.versions.filter((v) => !(v.promptId === promptId && v.id === versionId)),
        }));
      },

      addResource: (item) => {
        const created: ResourceItem = {
          ...item,
          id: newId(),
          createdAt: new Date().toISOString(),
          commands: item.commands.filter((c) => c.command.trim().startsWith('/')),
        };
        set((st) => ({ resources: [created, ...st.resources] }));
        return created;
      },

      deleteResource: (id) => {
        set((st) => ({ resources: st.resources.filter((r) => r.id !== id) }));
      },

      updateResource: (id, patch) => {
        const name = patch.name.trim();
        if (!name) return false;
        const s = get();
        if (!s.resources.some((r) => r.id === id)) return false;
        // Команды нормализуем и дедуплицируем (пустое описание дополняем непустым)
        const byCommand = new Map<string, { command: string; description: string }>();
        for (const c of patch.commands) {
          const command = normalizeResourceCommand(c.command);
          if (!command) continue;
          const key = command.toLowerCase();
          const prev = byCommand.get(key);
          if (!prev) byCommand.set(key, { command, description: c.description.trim() });
          else if (!prev.description && c.description.trim()) prev.description = c.description.trim();
        }
        const kind = RESOURCE_KINDS.includes(patch.kind) ? patch.kind : 'link';
        set((st) => ({
          resources: st.resources.map((r) =>
            r.id === id
              ? {
                  ...r,
                  name,
                  url: patch.url.trim(),
                  kind,
                  description: patch.description.trim(),
                  category: patch.category?.trim() ? patch.category.trim() : undefined,
                  commands: [...byCommand.values()],
                }
              : r,
          ),
        }));
        return true;
      },

      updateResourceCommand: (resourceId, index, patch) => {
        const s = get();
        const res = s.resources.find((r) => r.id === resourceId);
        const current = res?.commands[index];
        if (!res || !current) return false;
        const command =
          patch.command !== undefined ? normalizeResourceCommand(patch.command) : current.command;
        if (!command) return false;
        const dup = res.commands.some(
          (c, i) => i !== index && c.command.toLowerCase() === command.toLowerCase(),
        );
        if (dup) return false;
        const description = patch.description !== undefined ? patch.description : current.description;
        set((st) => ({
          resources: st.resources.map((r) =>
            r.id === resourceId
              ? {
                  ...r,
                  commands: r.commands.map((c, i) =>
                    i === index ? { command, description } : c,
                  ),
                }
              : r,
          ),
        }));
        return true;
      },

      addResourceCommand: (resourceId, cmd) => {
        const command = normalizeResourceCommand(cmd.command);
        if (!command) return false;
        const s = get();
        const res = s.resources.find((r) => r.id === resourceId);
        if (!res) return false;
        const description = cmd.description.trim();
        const existingIdx = res.commands.findIndex(
          (c) => c.command.toLowerCase() === command.toLowerCase(),
        );
        set((st) => ({
          resources: st.resources.map((r) => {
            if (r.id !== resourceId) return r;
            if (existingIdx >= 0) {
              return {
                ...r,
                commands: r.commands.map((c, i) =>
                  i === existingIdx && !c.description && description
                    ? { ...c, description }
                    : c,
                ),
              };
            }
            return { ...r, commands: [...r.commands, { command, description }] };
          }),
        }));
        return true;
      },

      removeResourceCommand: (resourceId, index) => {
        set((st) => ({
          resources: st.resources.map((r) =>
            r.id === resourceId
              ? { ...r, commands: r.commands.filter((_, i) => i !== index) }
              : r,
          ),
        }));
      },

      addPromptSource: (input) => {
        const parsed = parseGithubRepoInput(input.repo);
        if (!parsed) return null;
        const source: PromptSource = {
          id: newId(),
          name: input.name?.trim() || parsed.repo,
          repo: parsed.repo,
          url: parsed.url,
          filePath: input.filePath?.trim() || 'README.md',
          format: input.format ?? 'auto',
          category: input.category?.trim() || '',
          enabled: true,
          createdAt: new Date().toISOString(),
        };
        set((st) => ({ promptSources: [source, ...st.promptSources] }));
        return source;
      },

      deletePromptSource: (id) => {
        set((st) => ({ promptSources: st.promptSources.filter((s) => s.id !== id) }));
      },

      setPromptSourceEnabled: (id, enabled) => {
        set((st) => ({
          promptSources: st.promptSources.map((s) => (s.id === id ? { ...s, enabled } : s)),
        }));
      },

      syncPromptSource: async (id) => {
        const zero: SyncOutcome & { error?: string } = { added: 0, updated: 0, skippedEdited: 0, errors: [] };
        const src = get().promptSources.find((s) => s.id === id);
        if (!src) return { ...zero, error: 'Источник не найден' };
        const now = new Date().toISOString();
        try {
          const fetched =
            src.format === 'tree'
              ? (
                  await fetchGithubTreePrompts(src.repo, {
                    prefix: src.filePath && src.filePath !== 'README.md' ? src.filePath : undefined,
                  })
                ).prompts
              : parsePromptCollection(
                  (await fetchGithubFile(src.repo, src.filePath)).text,
                  src.format,
                );
          if (!fetched.length) throw new Error('В файле не нашлось промтов — проверьте путь и формат');
          let outcome: SyncOutcome = { added: 0, updated: 0, skippedEdited: 0, errors: [] };
          set((st) => {
            const folders = st.folders.some((f) => f.name === COLLECTIONS_FOLDER)
              ? st.folders
              : normalizeFolders([
                  ...st.folders,
                  {
                    id: newId(),
                    name: COLLECTIONS_FOLDER,
                    parent: null,
                    children: [],
                    icon: 'Globe',
                    color: '#FF6B35',
                    order: st.folders.length,
                  } as Folder,
                ]);
            const merged = mergeSyncedPrompts(st.prompts, src, fetched, now);
            outcome = {
              added: merged.added,
              updated: merged.updated,
              skippedEdited: merged.skippedEdited,
              errors: [],
            };
            return {
              prompts: merged.prompts,
              folders,
              tags: recomputeTags(merged.prompts),
              promptSources: st.promptSources.map((s) =>
                s.id === id
                  ? {
                      ...s,
                      lastSyncAt: now,
                      lastError: undefined,
                      lastImported: merged.added,
                      lastResult: `Добавлено ${merged.added}, обновлено ${merged.updated}, пропущено ваших правок: ${merged.skippedEdited}`,
                    }
                  : s,
              ),
            };
          });
          return outcome;
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          set((st) => ({
            promptSources: st.promptSources.map((s) =>
              s.id === id ? { ...s, lastSyncAt: now, lastError: message } : s,
            ),
          }));
          return { ...zero, error: message };
        }
      },

      syncAllPromptSources: async () => {
        const total: SyncOutcome = { added: 0, updated: 0, skippedEdited: 0, errors: [] };
        const enabled = get().promptSources.filter((s) => s.enabled);
        for (const src of enabled) {
          const r = await get().syncPromptSource(src.id);
          total.added += r.added;
          total.updated += r.updated;
          total.skippedEdited += r.skippedEdited;
          if (r.error) total.errors.push(`${src.name}: ${r.error}`);
        }
        return total;
      },

      deletePrompt: (id) => {
        versionedInSession.delete(id);
        set((s) => {
          const prompts = s.prompts.filter((p) => p.id !== id);
          const wasSelected = s.selectedPromptId === id;
          return {
            prompts,
            tags: recomputeTags(prompts),
            versions: s.versions.filter((v) => v.promptId !== id),
            selectedPromptId: wasSelected ? (prompts[0]?.id ?? null) : s.selectedPromptId,
          };
        });
      },

      duplicatePrompt: (id) => {
        const src = get().prompts.find((p) => p.id === id);
        if (!src) return;
        const newIdValue = newId();
        const now = new Date().toISOString();
        const copy: Prompt = {
          ...src,
          id: newIdValue,
          title: `${src.title} (копия)`,
          path: `${src.path} (копия)`,
          starred: false,
          usageCount: 0,
          createdAt: now,
          updatedAt: now,
        };
        set((s) => ({ prompts: [copy, ...s.prompts], selectedPromptId: newIdValue }));
      },

      renamePrompt: (id, title) => {
        const clean = title.trim();
        if (!clean) return;
        set((s) => ({
          prompts: s.prompts.map((p) =>
            p.id === id
              ? {
                  ...p,
                  title: clean,
                  path: p.path.includes('/') ? `${p.path.split('/')[0]}/${clean}` : clean,
                  updatedAt: new Date().toISOString(),
                }
              : p,
          ),
        }));
      },

      toggleStar: (id) => {
        set((s) => ({
          prompts: s.prompts.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p)),
        }));
      },

      incrementUsage: (id) => {
        set((s) => ({
          prompts: s.prompts.map((p) => (p.id === id ? { ...p, usageCount: p.usageCount + 1 } : p)),
        }));
      },

      setVar: (id, key, value) => {
        set((s) => ({
          prompts: s.prompts.map((p) =>
            p.id === id
              ? { ...p, vars: { ...p.vars, [key]: value }, updatedAt: new Date().toISOString() }
              : p,
          ),
        }));
      },

      adaptVars: (id) => {
        const s = get();
        const prompt = s.prompts.find((p) => p.id === id);
        if (!prompt) return 0;
        let changed = 0;
        const vars: Record<string, string> = {};
        for (const [k, v] of Object.entries(prompt.vars)) {
          const adapted = adaptVariableValue(v);
          if (adapted !== v) changed++;
          vars[k] = adapted;
        }
        if (changed === 0) return 0;
        set((st) => ({
          prompts: st.prompts.map((p) =>
            p.id === id ? { ...p, vars, updatedAt: new Date().toISOString() } : p,
          ),
        }));
        return changed;
      },

      clearVars: (id) => {
        set((s) => ({
          prompts: s.prompts.map((p) =>
            p.id === id ? { ...p, vars: {}, updatedAt: new Date().toISOString() } : p,
          ),
        }));
      },

      /** Удаляет значения переменных, которых больше нет в тексте промпта (§4.2). */
      pruneVars: (id) => {
        set((s) => ({
          prompts: s.prompts.map((p) => {
            if (p.id !== id) return p;
            const used = new Set(extractVariables(getPromptText(p)));
            const vars: Record<string, string> = {};
            Object.entries(p.vars).forEach(([k, v]) => {
              if (used.has(k)) vars[k] = v;
            });
            return { ...p, vars };
          }),
        }));
      },

      // ============ Папки ============

      selectFolder: (folderId) => set({ selectedFolderId: folderId, activeTagFilters: [] }),

      createFolder: (name, opts = {}) => {
        const clean = name.trim();
        if (!clean) return;
        const s = get();
        const parent = opts.parent ?? null;
        // запрещаем дубли имени внутри одной группы
        if (s.folders.some((f) => f.name === clean && (f.parent ?? null) === parent)) return;

        const folder: Folder = {
          id: newId(),
          name: clean,
          parent,
          children: [],
          icon: opts.icon ?? 'Folder',
          color: opts.color ?? '#FF6B35',
          order: getSiblings(s.folders, parent).length,
        };
        // parent/children хранят id — каскад не требуется (§3.1/§3.6)
        const withChild = parent
          ? s.folders.map((f) =>
              f.id === parent ? { ...f, children: [...f.children, folder.id] } : f,
            )
          : s.folders;
        set({ folders: normalizeFolders([...withChild, folder]) });
      },

      renameFolder: (id, newName) => {
        const clean = newName.trim();
        if (!clean) return;
        const s = get();
        const target = s.folders.find((f) => f.id === id);
        if (!target || target.name === clean) return;
        const prompts = s.prompts.map((p) =>
          p.folder === target.name
            ? {
                ...p,
                folder: clean,
                path: p.path.startsWith(target.name) ? p.path.replace(target.name, clean) : p.path,
              }
            : p,
        );
        set({
          prompts,
          tags: recomputeTags(prompts),
          folders: s.folders.map((f) => (f.id === id ? { ...f, name: clean } : f)),
        });
      },

      deleteFolder: (id, strategy = 'cascade') => {
        const s = get();
        if (!s.folders.some((f) => f.id === id)) return;
        const target = s.folders.find((f) => f.id === id)!;
        const removedIds = new Set([id, ...getDescendantIds(s.folders, id)]);
        const removedNames = new Set(
          s.folders.filter((f) => removedIds.has(f.id)).map((f) => f.name),
        );

        if (strategy === 'promote') {
          // Дочерние папки и промпты поднимаем на уровень родителя удаляемой папки.
          const newParent = target.parent ?? null;
          const newParentName = newParent
            ? s.folders.find((f) => f.id === newParent)?.name ?? null
            : null;
          // Промты удаляемой папки и всех её потомков переводим в родителя (или в корень).
          const prompts = s.prompts.map((p) =>
            removedNames.has(p.folder)
              ? {
                  ...p,
                  folder:
                    newParentName ??
                    (s.folders.some((f) => f.name === 'Development')
                      ? 'Development'
                      : newParentName ?? p.folder),
                }
              : p,
          );
          // Детей поднимаем на уровень выше, удаляем только саму папку.
          const folders = normalizeFolders(
            s.folders
              .filter((f) => f.id !== id)
              .map((f) =>
                f.parent === id
                  ? { ...f, parent: newParent }
                  : removedIds.has(f.id)
                    ? f // глубже входящие подпапки удаляются каскадно
                    : f,
              ),
          );
          set({
            prompts,
            folders,
            tags: recomputeTags(prompts),
            selectedFolderId: removedIds.has(s.selectedFolderId) ? 'all' : s.selectedFolderId,
            // Раскрыть родителя, чтобы поднятые дети были видны.
          });
          return;
        }

        // cascade — существующее поведение v2.0.1.
        const prompts = s.prompts.filter((p) => !removedNames.has(p.folder));
        const folders = normalizeFolders(
          s.folders
            .filter((f) => !removedIds.has(f.id))
            .map((f) => ({ ...f, children: f.children.filter((c) => !removedIds.has(c)) })),
        );
        set({
          prompts,
          folders,
          tags: recomputeTags(prompts),
          selectedFolderId: removedIds.has(s.selectedFolderId) ? 'all' : s.selectedFolderId,
        });
      },

      moveFolderUp: (id) => {
        set((s) => {
          const target = s.folders.find((f) => f.id === id);
          if (!target) return s;
          const sibs = getSiblings(s.folders, target.parent ?? null);
          const idx = sibs.findIndex((f) => f.id === id);
          if (idx <= 0) return s;
          return { folders: reorderSiblings(s.folders, target.parent ?? null, idx, idx - 1) };
        });
      },

      moveFolderDown: (id) => {
        set((s) => {
          const target = s.folders.find((f) => f.id === id);
          if (!target) return s;
          const sibs = getSiblings(s.folders, target.parent ?? null);
          const idx = sibs.findIndex((f) => f.id === id);
          if (idx < 0 || idx >= sibs.length - 1) return s;
          return { folders: reorderSiblings(s.folders, target.parent ?? null, idx, idx + 1) };
        });
      },

      updateFolderStyle: (id, patch) => {
        set((s) => ({
          folders: s.folders.map((f) => (f.id === id ? { ...f, ...patch } : f)),
        }));
      },

      countFolderPrompts: (id) => {
        const s = get();
        const ids = new Set([id, ...getDescendantIds(s.folders, id)]);
        const names = new Set(s.folders.filter((f) => ids.has(f.id)).map((f) => f.name));
        return s.prompts.filter((p) => names.has(p.folder)).length;
      },

      // ===== Полная редакторская доступность папок (ЦЕЛЬ 2, §4.4) =====

      updateFolder: (id, patch) => {
        const s = get();
        const target = s.folders.find((f) => f.id === id);
        if (!target) return;
        // Смена родителя — защита от цикла и согласованность children.
        if (patch.parent !== undefined && patch.parent !== target.parent) {
          if (patch.parent === id) return;
          const desc = getDescendantIds(s.folders, id);
          if (desc.includes(patch.parent ?? '')) return;
        }
        // Переименование — согласованность prompt.folder (см. §2.1 ТЗ / renameFolder).
        const cleanName = typeof patch.name === 'string' ? patch.name.trim() : null;
        if (cleanName !== null && cleanName !== target.name) {
          // дубликат имени в той же группе игнорируем
          if (
            s.folders.some(
              (f) => f.name === cleanName && (f.parent ?? null) === target.parent && f.id !== id,
            )
          ) {
            return;
          }
          const prompts = s.prompts.map((p) =>
            p.folder === target.name
              ? {
                  ...p,
                  folder: cleanName,
                  path: p.path.startsWith(target.name)
                    ? p.path.replace(target.name, cleanName)
                    : p.path,
                }
              : p,
          );
          set((st) => ({
            prompts,
            tags: recomputeTags(prompts),
            folders: normalizeFolders(
              st.folders.map((f) => (f.id === id ? { ...f, ...patch } : f)),
            ),
          }));
          return;
        }
        set((st) => ({
          folders: normalizeFolders(
            st.folders.map((f) => (f.id === id ? { ...f, ...patch } : f)),
          ),
        }));
      },

      moveFolder: (id, newParent, newOrder) => {
        const s = get();
        const target = s.folders.find((f) => f.id === id);
        if (!target) return;
        if (newParent === id) return; // нельзя вложить в себя
        const desc = getDescendantIds(s.folders, id);
        if (newParent !== null && desc.includes(newParent)) return; // нельзя в потомка

        const next = s.folders.map((f) =>
          f.id === id ? { ...f, parent: newParent } : f,
        );
        // Порядок: если задан — применяем, иначе ставим в конец нового списка сиблингов.
        const sibs = getSiblings(next, newParent);
        const from = sibs.findIndex((f) => f.id === id);
        const to =
          newOrder !== undefined && newOrder >= 0 && newOrder < sibs.length
            ? newOrder
            : sibs.length - 1;
        const reordered = reorderSiblings(next, newParent, from, to);
        set({ folders: normalizeFolders(reordered) });
      },

      reorderFolders: (parentId, orderedIds) => {
        set((s) => {
          const byId = new Map(orderedIds.map((id, i) => [id, i]));
          const folders = s.folders.map((f) =>
            (f.parent ?? null) === parentId && byId.has(f.id)
              ? { ...f, order: byId.get(f.id)! }
              : f,
          );
          return { folders: normalizeFolders(folders) };
        });
      },

      duplicateFolder: (id) => {
        const s = get();
        if (!s.folders.some((f) => f.id === id)) return;
        // Копируем всё поддерево с новыми id и перестроенными parent-связями.
        const desc = [id, ...getDescendantIds(s.folders, id)];
        const idMap = new Map<string, string>();
        desc.forEach((oldId) => idMap.set(oldId, newId()));
        const idToName = new Map(s.folders.map((f) => [f.id, f.name]));
        const byId = new Map(s.folders.map((f) => [f.id, f]));

        const origin = byId.get(id)!;
        const newRootName = `${origin.name} (копия)`;
        const copies: Folder[] = desc.map((oldId) => {
          const src = byId.get(oldId)!;
          const parentId =
            src.parent && idMap.has(src.parent) ? idMap.get(src.parent)! : src.parent;
          return {
            ...src,
            id: idMap.get(oldId)!,
            name: oldId === id ? newRootName : src.name,
            parent: parentId,
            children: [],
          };
        });
        // children пересоберём через normalizeFolders (parent — источник истины).
        const folders = normalizeFolders([...s.folders, ...copies]);

        // Промты внутри поддерева тоже копируем в новую папку.
        const names = new Set(desc.map((d) => idToName.get(d)));
        const extra: Prompt[] = [];
        s.prompts.forEach((p) => {
          if (names.has(p.folder)) {
            extra.push({ ...p, id: newId(), title: p.title, folder: newRootName });
          }
        });
        set({
          folders,
          prompts: [...s.prompts, ...extra],
          tags: recomputeTags([...s.prompts, ...extra]),
        });
      },

      toggleFolderPin: (id) => {
        set((s) => ({
          folders: normalizeFolders(
            s.folders.map((f) => (f.id === id ? { ...f, isPinned: !f.isPinned } : f)),
          ),
        }));
      },

      toggleFolderExpanded: (id) => {
        set((s) => ({
          folders: normalizeFolders(
            s.folders.map((f) => (f.id === id ? { ...f, isExpanded: !(f.isExpanded ?? true) } : f)),
          ),
        }));
      },

      // ============ Импорт (§5) ============

      applyImport: (incoming, conflicts, incomingFolders, incomingVersions = []) => {
        const s = get();
        const merged = applyMerge(s.prompts, incoming, conflicts);

        // папки: создаём отсутствующие с сохранением иерархии (§5.2)
        // + автосоздание категорий из путей вида "A/B/C" в prompt.folder
        const folders: Folder[] = [...s.folders];
        const existingByName = new Map(s.folders.map((f) => [f.name, f]));
        const existingIds = new Set(s.folders.map((f) => f.id));

        // собрать все имена категорий, которые должны существовать
        const requiredNames = new Map<string, { fullPath: string; parentName: string | null }>();
        const addPath = (fullPath: string) => {
          const parts = fullPath.split('/').map((p) => p.trim()).filter(Boolean);
          let acc = '';
          let parentName: string | null = null;
          for (const part of parts) {
            acc = acc ? `${acc}/${part}` : part;
            if (!requiredNames.has(part) && !existingByName.has(part)) {
              requiredNames.set(part, { fullPath: part, parentName });
            }
            // для иерархических имён: parent = предыдущий сегмент
            // но если папка уже есть или будет создана, связь установим позже
            parentName = part;
          }
        };
        // из явного списка папок
        incomingFolders.forEach((f) => {
          if (!existingByName.has(f.name) && !requiredNames.has(f.name)) {
            const parentName = f.parent ? incomingFolders.find((p) => p.id === f.parent)?.name ?? null : null;
            requiredNames.set(f.name, { fullPath: f.name, parentName });
          }
        });
        // из путей промптов (например "Dev/Sub" без entries в folders)
        incoming.forEach((p) => {
          if (p.folder) addPath(p.folder);
        });

        // упорядочить по глубине (родители перед детьми)
        const depthOf = (name: string): number => {
          const info = requiredNames.get(name);
          if (!info || !info.parentName) return 0;
          // если родитель тоже в requiredNames — рекурсивно
          if (requiredNames.has(info.parentName)) return 1 + depthOf(info.parentName);
          return 1;
        };
        const toCreateNames = [...requiredNames.keys()].sort((a, b) => depthOf(a) - depthOf(b));

        // карта: имя -> id (созданные + существующие)
        const nameToId = new Map<string, string>();
        s.folders.forEach((f) => nameToId.set(f.name, f.id));

        let created = 0;
        for (const name of toCreateNames) {
          if (existingByName.has(name)) continue;
          const info = requiredNames.get(name)!;
          // найти id родителя (уже должен быть в nameToId, если создан ранее)
          let parentId: string | null = null;
          if (info.parentName) {
            parentId = nameToId.get(info.parentName) ?? null;
            // если родитель — часть пути "A/B", а B ещё не создан, parentName уже резолвлен выше
          }
          // также пробуем взять parent из исходного incomingFolders для точного соответствия
          const src = incomingFolders.find((f) => f.name === name);
          if (src?.parent && !parentId) {
            const parentName2 = incomingFolders.find((p) => p.id === src.parent)?.name ?? null;
            if (parentName2) parentId = nameToId.get(parentName2) ?? null;
          }
          const id = src?.id && !existingIds.has(src.id) && !nameToId.has(src.id) ? src.id : newId();
          const order = getSiblings(folders, parentId).length;
          const nf: Folder = {
            id,
            name,
            parent: parentId,
            children: [],
            icon: src?.icon ?? 'Folder',
            color: src?.color ?? '#FF6B35',
            order,
          };
          folders.push(nf);
          nameToId.set(name, id);
          existingIds.add(id);
          created++;
        }

        // если были вложенные папки из incomingFolders, которые уже существовали по имени,
        // но их parent связь теперь известна — обновляем parent (только если ранее был null и теперь есть родитель)
        const finalFolders = normalizeFolders(folders);

        // История версий из файла: promptId входящих промтов после applyMerge
        // мог смениться (новые id / overwrite сохраняет существующий) —
        // сопоставляем по ключу конфликта, id перевыдаём при коллизии,
        // номера версий перенумеровываем под локальную историю (collision-safe).
        let versions = s.versions;
        if (incomingVersions.length) {
          const finalByKey = new Map<string, Prompt>();
          merged.prompts.forEach((p) => {
            const k = conflictKey(p);
            if (!finalByKey.has(k)) finalByKey.set(k, p);
          });
          const incomingById = new Map(incoming.map((p) => [p.id, p]));
          const takenIds = new Set(versions.map((v) => v.id));
          for (const v of incomingVersions) {
            const inc = incomingById.get(v.promptId);
            if (!inc) continue;
            const final = finalByKey.get(conflictKey(inc));
            if (!final) continue;
            const id = v.id && !takenIds.has(v.id) ? v.id : newId();
            takenIds.add(id);
            versions = capPromptVersions(
              [...versions, { ...v, id, promptId: final.id, version: nextVersionNumber(versions, final.id) }],
              final.id,
            );
          }
        }

        set({ prompts: merged.prompts, folders: finalFolders, tags: recomputeTags(merged.prompts), versions });
        return {
          foldersCreated: created,
          imported: merged.imported,
          skipped: merged.skipped,
          replaced: merged.replaced,
        };
      },

      movePromptToFolder: (id, folderName) => {
        const clean = folderName.trim();
        if (!clean) return;
        const s = get();
        // создаём папку-получатель на лету, если её ещё нет (корневой уровень)
        let folders = s.folders;
        if (!s.folders.some((f) => f.name === clean)) {
          const nf: Folder = {
            id: newId(),
            name: clean,
            parent: null,
            children: [],
            icon: 'Folder',
            color: '#FF6B35',
            order: getSiblings(s.folders, null).length,
          };
          folders = normalizeFolders([...s.folders, nf]);
        }
        set((st) => ({
          folders,
          prompts: st.prompts.map((p) =>
            p.id === id
              ? { ...p, folder: clean, path: `${clean}/${p.title}`, updatedAt: new Date().toISOString() }
              : p,
          ),
        }));
      },

      // ===== Полная редакторская доступность промтов (ЦЕЛЬ 2, §4.4) =====

      movePrompt: (id, newFolderName, newOrder) => {
        const clean = newFolderName.trim();
        if (!clean) return;
        const s = get();
        let folders = s.folders;
        if (!s.folders.some((f) => f.name === clean)) {
          const nf: Folder = {
            id: newId(),
            name: clean,
            parent: null,
            children: [],
            icon: 'Folder',
            color: '#FF6B35',
            order: getSiblings(s.folders, null).length,
          };
          folders = normalizeFolders([...s.folders, nf]);
        }
        set((st) => ({
          folders,
          prompts: st.prompts.map((p) =>
            p.id === id
              ? {
                  ...p,
                  folder: clean,
                  order: newOrder,
                  path: `${clean}/${p.title}`,
                  updatedAt: new Date().toISOString(),
                }
              : p,
          ),
        }));
      },

      bulkMovePrompts: (ids, newFolderName) => {
        const clean = newFolderName.trim();
        if (!clean) return;
        const s = get();
        let folders = s.folders;
        if (!s.folders.some((f) => f.name === clean)) {
          const nf: Folder = {
            id: newId(),
            name: clean,
            parent: null,
            children: [],
            icon: 'Folder',
            color: '#FF6B35',
            order: getSiblings(s.folders, null).length,
          };
          folders = normalizeFolders([...s.folders, nf]);
        }
        const setIds = new Set(ids);
        set((st) => ({
          folders,
          prompts: st.prompts.map((p, i) =>
            setIds.has(p.id)
              ? { ...p, folder: clean, order: i, path: `${clean}/${p.title}`, updatedAt: new Date().toISOString() }
              : p,
          ),
        }));
      },

      reorderPrompts: (folderName, orderedIds) => {
        const byId = new Map(orderedIds.map((id, i) => [id, i]));
        set((s) => ({
          prompts: s.prompts.map((p) =>
            p.folder === folderName && byId.has(p.id)
              ? { ...p, order: byId.get(p.id)! }
              : p,
          ),
        }));
      },

      updatePromptAppearance: (id, patch) => {
        set((s) => ({
          prompts: s.prompts.map((p) =>
            p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p,
          ),
        }));
      },

      // ============ Теги ============

      toggleTagFilter: (tag) => {
        set((s) => ({
          activeTagFilters: s.activeTagFilters.includes(tag)
            ? s.activeTagFilters.filter((t) => t !== tag)
            : [...s.activeTagFilters, tag],
        }));
      },

      clearTagFilters: () => set({ activeTagFilters: [] }),

      addTagToPrompt: (id, tag) => {
        const clean = tag.replace(/^#/, '').trim();
        if (!clean) return;
        set((s) => {
          const prompts = s.prompts.map((p) =>
            p.id === id && !p.tags.includes(clean) ? { ...p, tags: [...p.tags, clean] } : p,
          );
          return { prompts, tags: recomputeTags(prompts) };
        });
      },

      removeTagFromPrompt: (id, tag) => {
        set((s) => {
          const prompts = s.prompts.map((p) =>
            p.id === id ? { ...p, tags: p.tags.filter((t) => t !== tag) } : p,
          );
          return { prompts, tags: recomputeTags(prompts) };
        });
      },

      // ============ UI ============

      setSearchQuery: (q) => set({ searchQuery: q }),
      setEditorMode: (m) => set({ editorMode: m }),
      setSortBy: (s) => set({ sortBy: s }),
      setDirty: (d) => set({ isDirty: d }),
      markSaved: () => set({ isDirty: false, lastSavedAt: new Date().toISOString() }),
      setAutosave: (v) => set({ autosave: v }),
      setEditorFontSize: (v) =>
        set({ editorFontSize: Math.min(20, Math.max(10, Math.round(v))) }),
    }),
    {
      name: 'promtova-state',
      version: 9,
      // Нативное хранилище (Electron → файл на диске; веб/тесты → in-memory) (§2.1)
      storage: createDebouncedPersistStorage(),
      partialize: (s) => ({
        prompts: s.prompts,
        folders: s.folders,
        versions: s.versions,
        resources: s.resources,
        promptSources: s.promptSources,
        selectedFolderId: s.selectedFolderId,
        editorMode: s.editorMode,
        sortBy: s.sortBy,
        autosave: s.autosave,
        editorFontSize: s.editorFontSize,
      }),
      /** Миграция данных старых версий (см. migratePersisted): v1→v2, v2→v3, v3→v4 (история), v4→v5 («Склад»), v5→v6 (каталоги), v6→v7 (команды), v7→v8 (источники), v8→v9 (tree-синк). */
      migrate: migratePersisted,
      /** Теги — производные, пересчитываем после гидрации. */
      merge: (persisted, current) => {
        const merged = { ...current, ...(persisted as Partial<PromtovaState>) };
        merged.tags = recomputeTags(merged.prompts ?? []);
        return merged;
      },
    },
  ),
);

// ============= THEME STORE =============
interface ThemeState {
  currentTheme: string;
  customThemes: CustomTheme[];
  setTheme: (id: string) => void;
  addCustomTheme: (theme: CustomTheme) => void;
  removeCustomTheme: (id: string) => void;
  /** Новогодний оверлей (снег/гирлянда поверх темы). По умолчанию включён в сезон. */
  nyfxEnabled: boolean;
  /** Предложение отката после 12 янв 2027 отклонено пользователем. */
  nyOfferDismissed: boolean;
  setNyFx: (enabled: boolean) => void;
  dismissNyOffer: () => void;
}

const presetThemes = {
  warm: {
    'bg-primary': '#1A0F0A',
    'bg-sidebar': '#1F1308',
    'bg-panel': '#241708',
    'bg-elevated': '#2A1B0C',
    'bg-hover': '#2F1F10',
    'bg-active': '#352414',
    'accent-primary': '#FF9B3D',
    'accent-hover': '#FFAB55',
    'accent-subtle': '#3D2518',
    'text-primary': '#FFE9D2',
    'text-secondary': '#C9A88A',
    'text-muted': '#8A6E58',
    'border-primary': '#3D2A1A',
    'border-subtle': '#2A1B0C',
  },
  ocean: {
    'bg-primary': '#0A1118',
    'bg-sidebar': '#0C141E',
    'bg-panel': '#0F1825',
    'bg-elevated': '#131D2C',
    'bg-hover': '#172233',
    'bg-active': '#1B2739',
    'accent-primary': '#3DA8FF',
    'accent-hover': '#5BB7FF',
    'accent-subtle': '#10243A',
    'text-primary': '#E6F1FF',
    'text-secondary': '#A7BBD0',
    'text-muted': '#6B82A0',
    'border-primary': '#1F2C3F',
    'border-subtle': '#15202E',
  },
  mint: {
    'bg-primary': '#0A1410',
    'bg-sidebar': '#0C1814',
    'bg-panel': '#0F1E18',
    'bg-elevated': '#13261F',
    'bg-hover': '#172D26',
    'bg-active': '#1B352D',
    'accent-primary': '#3DC9A8',
    'accent-hover': '#52D8B8',
    'accent-subtle': '#0F2A22',
    'text-primary': '#E0F5ED',
    'text-secondary': '#A0C7BA',
    'text-muted': '#688A7D',
    'border-primary': '#1E3A30',
    'border-subtle': '#142822',
  },
  lavender: {
    'bg-primary': '#120A18',
    'bg-sidebar': '#160C1E',
    'bg-panel': '#1A0F25',
    'bg-elevated': '#1F132D',
    'bg-hover': '#241736',
    'bg-active': '#291B3F',
    'accent-primary': '#B07AFF',
    'accent-hover': '#C094FF',
    'accent-subtle': '#241636',
    'text-primary': '#EFE3FF',
    'text-secondary': '#B8A5D4',
    'text-muted': '#7C6A95',
    'border-primary': '#2D1F3F',
    'border-subtle': '#1F142A',
  },
  mono: {
    'bg-primary': '#000000',
    'bg-sidebar': '#0A0A0A',
    'bg-panel': '#111111',
    'bg-elevated': '#1A1A1A',
    'bg-hover': '#222222',
    'bg-active': '#2A2A2A',
    'accent-primary': '#FFFFFF',
    'accent-hover': '#E5E5E5',
    'accent-subtle': '#1A1A1A',
    'text-primary': '#FFFFFF',
    'text-secondary': '#B0B0B0',
    'text-muted': '#707070',
    'border-primary': '#2A2A2A',
    'border-subtle': '#1A1A1A',
  },
};

export const applyTheme = (themeId: string, customThemes: CustomTheme[] = []) => {
  const root = document.documentElement;
  root.setAttribute('data-theme', themeId);

  if (themeId.startsWith('custom-')) {
    const theme = customThemes.find((t) => t.id === themeId);
    if (theme) {
      Object.entries(theme.colors).forEach(([k, v]) => {
        root.style.setProperty(`--${k}`, v);
      });
    }
  } else if (Object.prototype.hasOwnProperty.call(presetThemes, themeId)) {
    const preset = (presetThemes as Record<string, Record<string, string>>)[themeId];
    Object.entries(preset).forEach(([k, v]) => {
      root.style.setProperty(`--${k}`, v);
    });
  } else {
    // Для встроенных тёмной/светлой тем убираем инлайн-переопределения
    const allVars = [
      'bg-primary', 'bg-sidebar', 'bg-panel', 'bg-elevated', 'bg-hover', 'bg-active',
      'accent-primary', 'accent-hover', 'accent-subtle',
      'text-primary', 'text-secondary', 'text-muted',
      'border-primary', 'border-subtle',
    ];
    allVars.forEach((v) => root.style.removeProperty(`--${v}`));
  }
};

export const presetThemeIds = ['dark', 'light', 'warm', 'ocean', 'mint', 'lavender', 'mono'];

// ============= UI STORE (modals, toasts) =============
export interface Toast {
  id: number;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

interface UIState {
  settingsOpen: boolean;
  exportOpen: boolean;
  libraryOpen: boolean;
  sourcesOpen: boolean;
  folderModalOpen: boolean;
  tagModalOpen: boolean;
  themeEditorOpen: boolean;
  shortcutsOpen: boolean;

  // целевые объекты для новых модалов
  folderModalParentId: string | null; // предвыбранный родитель (§3.3)
  renameFolderId: string | null; // §3.5
  renamePromptId: PromptId | null; // §7.3
  deleteFolderId: string | null; // §8.6
  mergeImport: ParsedImport | null; // §5.1
  deleteStrategy: 'promote' | 'cascade'; // §5.4 — выбор стратегии удаления папки

  // Полная редакторская доступность (ЦЕЛЬ 2): единая форма FolderEditor.
  folderEditorOpen: boolean;
  folderEditTargetId: string | null; // null => создание
  folderEditorParentId: string | null; // предвыбранный родитель при создании

  // Модалка перемещения папки/промта.
  moveDialogTarget: { entityType: 'folder' | 'prompt'; entityId: string } | null;

  toasts: Toast[];

  openSettings: () => void;
  closeSettings: () => void;
  openExport: () => void;
  closeExport: () => void;
  openLibrary: () => void;
  closeLibrary: () => void;
  openSources: () => void;
  closeSources: () => void;
  openFolderModal: (parentId?: string | null) => void;
  closeFolderModal: () => void;
  openTagModal: () => void;
  closeTagModal: () => void;
  openThemeEditor: () => void;
  closeThemeEditor: () => void;
  openShortcuts: () => void;
  closeShortcuts: () => void;
  openRenameFolder: (id: string) => void;
  closeRenameFolder: () => void;
  openRenamePrompt: (id: PromptId) => void;
  closeRenamePrompt: () => void;
  openDeleteFolder: (id: string) => void;
  closeDeleteFolder: () => void;
  openMerge: (data: ParsedImport) => void;
  closeMerge: () => void;

  openFolderEditor: (targetId: string | null, parentId?: string | null) => void;
  closeFolderEditor: () => void;
  openMoveDialog: (entityType: 'folder' | 'prompt', entityId: string) => void;
  closeMoveDialog: () => void;
  setDeleteStrategy: (s: 'promote' | 'cascade') => void;

  pushToast: (t: Omit<Toast, 'id'>) => void;
  dismissToast: (id: number) => void;
}

let toastCounter = 0;

export const useUIStore = create<UIState>((set) => ({
  settingsOpen: false,
  libraryOpen: false,
  sourcesOpen: false,
  exportOpen: false,
  folderModalOpen: false,
  tagModalOpen: false,
  themeEditorOpen: false,
  shortcutsOpen: false,
  folderModalParentId: null,
  renameFolderId: null,
  renamePromptId: null,
  deleteFolderId: null,
  mergeImport: null,
  deleteStrategy: 'cascade',
  folderEditorOpen: false,
  folderEditTargetId: null,
  folderEditorParentId: null,
  moveDialogTarget: null,
  toasts: [],

  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
  openExport: () => set({ exportOpen: true }),
  closeExport: () => set({ exportOpen: false }),
  openLibrary: () => set({ libraryOpen: true }),
  closeLibrary: () => set({ libraryOpen: false }),
  openSources: () => set({ sourcesOpen: true }),
  closeSources: () => set({ sourcesOpen: false }),
  openFolderModal: (parentId = null) =>
    // Создание папки идёт через единую форму FolderEditor (ЦЕЛЬ 2, §5.1):
    // create == edit, targetId = null.
    set({ folderEditorOpen: true, folderEditTargetId: null, folderEditorParentId: parentId }),
  closeFolderModal: () =>
    set({ folderEditorOpen: false, folderEditTargetId: null, folderEditorParentId: null }),
  openTagModal: () => set({ tagModalOpen: true }),
  closeTagModal: () => set({ tagModalOpen: false }),
  openThemeEditor: () => set({ themeEditorOpen: true }),
  closeThemeEditor: () => set({ themeEditorOpen: false }),
  openShortcuts: () => set({ shortcutsOpen: true }),
  closeShortcuts: () => set({ shortcutsOpen: false }),
  openRenameFolder: (id) => set({ renameFolderId: id }),
  closeRenameFolder: () => set({ renameFolderId: null }),
  openRenamePrompt: (id) => set({ renamePromptId: id }),
  closeRenamePrompt: () => set({ renamePromptId: null }),
  openDeleteFolder: (id) => set({ deleteFolderId: id }),
  closeDeleteFolder: () => set({ deleteFolderId: null }),
  openMerge: (data) => set({ mergeImport: data }),
  closeMerge: () => set({ mergeImport: null }),

  // Единая форма редакции папки: targetId null => создание.
  openFolderEditor: (targetId, parentId = null) =>
    set({
      folderEditorOpen: true,
      folderEditTargetId: targetId,
      folderEditorParentId: parentId,
    }),
  closeFolderEditor: () =>
    set({ folderEditorOpen: false, folderEditTargetId: null, folderEditorParentId: null }),
  openMoveDialog: (entityType, entityId) => set({ moveDialogTarget: { entityType, entityId } }),
  closeMoveDialog: () => set({ moveDialogTarget: null }),
  setDeleteStrategy: (s) => set({ deleteStrategy: s }),

  pushToast: (t) => {
    const id = ++toastCounter;
    set((s) => ({ toasts: [...s.toasts, { id, ...t }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }));
    }, 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}));

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      currentTheme: 'dark',
      customThemes: [],
      nyfxEnabled: isNewYearSeason(),
      nyOfferDismissed: false,
      setNyFx: (enabled) => set({ nyfxEnabled: enabled }),
      dismissNyOffer: () => set({ nyOfferDismissed: true }),
      setTheme: (id) => set({ currentTheme: id }),
      addCustomTheme: (theme) => set((s) => ({ customThemes: [...s.customThemes, theme] })),
      removeCustomTheme: (id) =>
        set((s) => ({
          customThemes: s.customThemes.filter((t) => t.id !== id),
          currentTheme: s.currentTheme === id ? 'dark' : s.currentTheme,
        })),
    }),
    {
      name: 'promtova-theme',
      // Нативное хранилище (Electron → файл на диске; веб/тесты → in-memory) (§2.1)
      storage: createDebouncedPersistStorage(),
    },
  ),
);
