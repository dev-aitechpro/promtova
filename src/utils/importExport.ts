// Импорт/экспорт базы промптов: валидация, разрешение конфликтов, формирование файла (§5).
import type { ExportData, Folder, MergeAction, Prompt, PromptVersion } from '../shared/types';
import { normalizeFolders } from './folders';
import { newId } from './promtova';
import { snapshotPrompt } from './promptVersions';

export const EXPORT_VERSION = '1.1';

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const str = (v: unknown, fallback = ''): string => (typeof v === 'string' ? v : fallback);

/**
 * Приводит произвольную запись к `Prompt`, отбрасывая некорректные (§5.3).
 * Возвращает null, если запись не может быть промптом.
 */
export const normalizePrompt = (raw: unknown, fallbackFolder = 'Development'): Prompt | null => {
  if (!isObj(raw)) return null;
  const title = str(raw.title).trim();
  // допускаем запись без заголовка, если есть содержимое
  const content = str(raw.content);
  const system = str(raw.system);
  const context = str(raw.context);
  const output = str(raw.output);
  if (!title && !content && !system && !context && !output) return null;

  const now = new Date().toISOString();
  const vars: Record<string, string> = {};
  if (isObj(raw.vars)) {
    for (const [k, v] of Object.entries(raw.vars)) {
      if (typeof v === 'string') vars[k] = v;
    }
  }

  return {
    id: typeof raw.id === 'number' ? String(raw.id) : str(raw.id) || newId(),
    title: title || 'Без названия',
    tags: Array.isArray(raw.tags) ? raw.tags.filter((t): t is string => typeof t === 'string') : [],
    preview: str(raw.preview),
    path: str(raw.path),
    content,
    system,
    context,
    output,
    useTemplate: raw.useTemplate === true,
    vars,
    starred: raw.starred === true,
    folder: str(raw.folder) || fallbackFolder,
    createdAt: str(raw.createdAt) || now,
    updatedAt: str(raw.updatedAt) || now,
    usageCount: typeof raw.usageCount === 'number' ? raw.usageCount : 0,
    // Полная редакторская доступность (ЦЕЛЬ 2): переносим опциональные поля как есть.
    icon: typeof raw.icon === 'string' ? raw.icon : undefined,
    color: typeof raw.color === 'string' ? raw.color : undefined,
    background: typeof raw.background === 'string' ? raw.background : undefined,
    isPinned: raw.isPinned === true,
    order: typeof raw.order === 'number' ? raw.order : undefined,
    // Происхождение из внешней коллекции (синк с GitHub) — сохраняем как есть при валидности.
    source:
      isObj(raw.source) &&
      typeof raw.source.sourceId === 'string' &&
      typeof raw.source.externalId === 'string'
        ? {
            sourceId: raw.source.sourceId,
            repo: str(raw.source.repo),
            url: str(raw.source.url),
            externalId: raw.source.externalId,
            contentHash: str(raw.source.contentHash),
            syncedAt: str(raw.source.syncedAt),
          }
        : undefined,
  };
};

/** Приводит запись к `Folder` (§5.3). */
export const normalizeFolder = (raw: unknown): Folder | null => {
  if (!isObj(raw)) return null;
  const name = str(raw.name).trim();
  if (!name) return null;
  return {
    id: str(raw.id) || newId(),
    name,
    parent: typeof raw.parent === 'string' ? raw.parent : null,
    children: Array.isArray(raw.children) ? raw.children.filter((c): c is string => typeof c === 'string') : [],
    icon: typeof raw.icon === 'string' ? raw.icon : 'Folder',
    color: typeof raw.color === 'string' ? raw.color : '#FF6B35',
    order: typeof raw.order === 'number' ? raw.order : 0,
    // Полная редакторская доступность (ЦЕЛЬ 2): дефолты для новых полей.
    iconColor: typeof raw.iconColor === 'string' ? raw.iconColor : '#FFFFFF',
    background: typeof raw.background === 'string' ? raw.background : 'transparent',
    isPinned: raw.isPinned === true,
    isExpanded: raw.isExpanded !== false,
    metadata: isObj(raw.metadata) ? raw.metadata : {},
  };
};

/** Приводит запись к `PromptVersion` (история версий из .prmt/schema 2.0); битые — в null. */
export const normalizePromptVersion = (raw: unknown): PromptVersion | null => {
  if (!isObj(raw) || !isObj(raw.snapshot)) return null;
  const promptId = str(raw.promptId);
  if (!promptId) return null;
  const snap = normalizePrompt({ ...raw.snapshot, id: promptId });
  if (!snap) return null;
  return {
    id: str(raw.id) || newId(),
    promptId,
    version: typeof raw.version === 'number' && raw.version > 0 ? Math.trunc(raw.version) : 1,
    createdAt: str(raw.createdAt) || new Date().toISOString(),
    note: str(raw.note),
    snapshot: snapshotPrompt(snap),
  };
};

export interface ParsedImport {
  prompts: Prompt[];
  folders: Folder[];
  versions: PromptVersion[];
  errors: string[];
}

/**
 * Разбирает содержимое импортируемого файла.
 * Поддерживаются: `.prmt`/`.json` (промпты + папки) и `.md`/`.txt` (один промпт).
 * Битые записи не роняют весь импорт — они подсчитываются в `errors` (§5.3).
 */
export const parseImportFile = (text: string, fallbackFolder = 'Development', titleHint = ''): ParsedImport => {
  const trimmed = text.trim();
  const errors: string[] = [];

  if (!trimmed) return { prompts: [], folders: [], versions: [], errors: ['Файл пуст'] };

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    let data: unknown;
    try {
      data = JSON.parse(trimmed);
    } catch {
      return { prompts: [], folders: [], versions: [], errors: ['Файл не является корректным JSON'] };
    }

    const root = isObj(data) ? data : { prompts: data };
    const rawPrompts = Array.isArray(root.prompts) ? root.prompts : null;
    if (!rawPrompts) {
      return { prompts: [], folders: [], versions: [], errors: ['В файле нет массива "prompts"'] };
    }

    const prompts: Prompt[] = [];
    rawPrompts.forEach((p, i) => {
      const norm = normalizePrompt(p, fallbackFolder);
      if (norm) prompts.push(norm);
      else errors.push(`Промпт #${i + 1} пропущен (нет заголовка и содержимого)`);
    });

    const rawFolders = Array.isArray(root.folders) ? root.folders : [];
    const folders: Folder[] = [];
    rawFolders.forEach((f) => {
      const norm = normalizeFolder(f);
      if (norm) folders.push(norm);
    });

    const rawVersions = Array.isArray(root.versions) ? root.versions : [];
    const versions = rawVersions
      .map(normalizePromptVersion)
      .filter((v): v is PromptVersion => v !== null);

    return { prompts, folders: normalizeFolders(folders), versions, errors };
  }

  // .md / .txt -> один промпт
  const firstLine = trimmed.split('\n', 1)[0].replace(/^#\s*/, '').trim();
  const title = titleHint || firstLine.slice(0, 80) || 'Импортированный промпт';
  const prompt = normalizePrompt({ title, content: trimmed }, fallbackFolder)!;
  return { prompts: [prompt], folders: [], versions: [], errors };
};

// ============ Разрешение конфликтов (§5.1) ============

export interface MergeConflict {
  key: string;
  incoming: Prompt;
  existing: Prompt;
  action: MergeAction;
}

/** Ключ конфликта — пара «заголовок + папка» (§5.1). */
export const conflictKey = (p: Pick<Prompt, 'title' | 'folder'>): string =>
  `${p.folder}\u0000${p.title.trim().toLowerCase()}`;

export const detectConflicts = (incoming: Prompt[], existing: Prompt[]): MergeConflict[] => {
  const byKey = new Map(existing.map((p) => [conflictKey(p), p]));
  const out: MergeConflict[] = [];
  const seen = new Set<string>();
  incoming.forEach((inc) => {
    const key = conflictKey(inc);
    const found = byKey.get(key);
    if (found && !seen.has(key)) {
      seen.add(key);
      out.push({ key, incoming: inc, existing: found, action: 'skip' });
    }
  });
  return out;
};

const uniqueTitle = (base: string, taken: Set<string>): string => {
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base} (копия ${n})`)) n++;
  return `${base} (копия ${n})`;
};

export interface MergeResult {
  prompts: Prompt[];
  imported: number;
  skipped: number;
  replaced: number;
}

/**
 * Применяет выбранные действия к конфликтующим промптам и добавляет остальные как новые.
 * `overwrite` сохраняет id и счётчики существующего промпта (§5.1).
 */
export const applyMerge = (
  existing: Prompt[],
  incoming: Prompt[],
  conflicts: MergeConflict[],
): MergeResult => {
  const actionByKey = new Map(conflicts.map((c) => [c.key, c.action]));
  const result: Prompt[] = [...existing];
  const indexById = new Map(result.map((p, i) => [p.id, i]));
  const takenTitles = new Set(result.map((p) => conflictKey(p)));

  let imported = 0;
  let skipped = 0;
  let replaced = 0;

  incoming.forEach((inc) => {
    const key = conflictKey(inc);
    const action = actionByKey.get(key);

    if (action === 'skip') {
      skipped++;
      return;
    }

    if (action === 'overwrite') {
      const target = result.find((p) => conflictKey(p) === key);
      if (target) {
        const idx = indexById.get(target.id)!;
        result[idx] = { ...inc, id: target.id, usageCount: target.usageCount, createdAt: target.createdAt };
        replaced++;
      }
      return;
    }

    // новый промпт (нет конфликта) или rename/duplicate
    const title =
      action === 'rename' ? uniqueTitle(inc.title, new Set(result.map((p) => p.title))) : inc.title;
    const copy: Prompt = { ...inc, id: newId(), title };
    result.unshift(copy);
    takenTitles.add(conflictKey(copy));
    imported++;
  });

  void takenTitles;
  return { prompts: result, imported, skipped, replaced };
};

// ============ Экспорт (§5.2) ============

export const buildExportData = (
  prompts: Prompt[],
  folders: Folder[],
  versions: PromptVersion[] = [],
): ExportData => ({
  version: EXPORT_VERSION,
  exportedAt: new Date().toISOString(),
  prompts,
  folders,
  // История включается в экспорт только если есть что писать — старые
  // потребители .prmt (и тесты) видят прежнюю форму payload (§5.2).
  ...(versions.length ? { versions } : {}),
});
