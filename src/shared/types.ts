// Shared types for Promtova application

/**
 * Промпт идентифицируется строковым id (crypto.randomUUID).
 * Ранее использовались числовые `Date.now()` — они мигрируются в строки при гидрации (§4.3).
 */
export type PromptId = string;

export interface Prompt {
  id: PromptId;
  title: string;
  tags: string[];
  preview: string;
  path: string;
  content: string;

  // Шаблонный режим (§4.1). Отсутствие полей = обычный режим, используется `content`.
  system?: string;
  context?: string;
  output?: string;
  useTemplate?: boolean;

  vars: Record<string, string>;
  starred: boolean;
  folder: string; // название папки, напр. "ChatGPT"
  createdAt: string;
  updatedAt: string;
  usageCount: number;

  // Полная редакторская доступность (ЦЕЛЬ 2, §4.2 ТЗ). Опциональны — дефолты при импорте.
  icon?: string; // имя иконки или svg-идентификатор
  color?: string; // #RRGGBB
  background?: string; // фон
  isPinned?: boolean; // default false
  order?: number; // сортировка внутри папки (для reorderPrompts)

  // Происхождение у промтов, подтянутых из внешней коллекции (GitHub-синк).
  source?: PromptSourceRef;
}

/** Формат внешней коллекции: один файл (csv/table/sections/codeblocks/details) или всё дерево репозитория (tree). */
export type PromptCollectionFormat = 'auto' | 'csv' | 'table' | 'sections' | 'codeblocks' | 'details' | 'tree';

/** Ссылка промта на внешнюю запись коллекции — ключ дедупа и защиты правок при синке. */
export interface PromptSourceRef {
  sourceId: string;
  repo: string; // owner/repo
  url: string; // ссылка на репозиторий
  externalId: string; // стабильный id записи в источнике (слаг заголовка)
  contentHash: string; // хэш title+content на момент последнего синка
  syncedAt: string;
}

/** Внешняя коллекция промтов (GitHub-репозиторий), за которой следит синк. */
export interface PromptSource {
  id: string;
  name: string;
  repo: string; // owner/repo
  url: string;
  filePath: string; // например, README.md или prompts.csv
  format: PromptCollectionFormat;
  category: string;
  enabled: boolean;
  createdAt: string;
  lastSyncAt?: string;
  lastError?: string;
  lastResult?: string; // человекочитаемый итог последнего синка
  lastImported?: number;
}

/**
 * Папка имеет стабильный `id`. Поля `parent`/`children` хранят **id** других папок
 * (ранее — названия), поэтому переименование не ломает иерархию (§3.1, §3.6).
 */
export interface Folder {
  id: string;
  name: string;
  parent: string | null; // id родительской папки
  children: string[]; // id дочерних папок
  icon?: string;
  color?: string;
  order: number;

  // Полная редакторская доступность (ЦЕЛЬ 2, §4.2 ТЗ). Опциональны — дефолты при импорте.
  iconColor?: string; // #RRGGBB, default '#FFFFFF'
  background?: string; // #RRGGBB | 'transparent', default 'transparent'
  isPinned?: boolean; // default false
  isExpanded?: boolean; // default true
  metadata?: Record<string, unknown>; // расширяемость
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
  count: number;
}

export interface CustomTheme {
  id: string;
  name: string;
  isCustom: true;
  colors: Record<string, string>;
}

/**
 * Редактируемое состояние промпта — содержимое снапшота версии истории.
 * Служебные поля (id/createdAt/updatedAt/usageCount) в снапшот не входят:
 * восстановление сохраняет идентичность и счётчики живого промпта.
 */
export type PromptVersionSnapshot = Pick<
  Prompt,
  | 'title' | 'tags' | 'preview' | 'path' | 'content'
  | 'system' | 'context' | 'output' | 'useTemplate'
  | 'vars' | 'starred' | 'folder'
  | 'icon' | 'color' | 'background' | 'isPinned' | 'order'
>;

/** Запись истории версий промпта (адаптировано из PR #1 форка dzemitryagent). */
export interface PromptVersion {
  id: string;
  promptId: PromptId;
  version: number;
  createdAt: string;
  note: string;
  snapshot: PromptVersionSnapshot;
}

/** Тип записи «Склада полезностей». */
export type ResourceKind = 'link' | 'skill' | 'plugin' | 'extension' | 'project';

/** Slash-команда агента (например, `/audit`) с человеческим описанием. */
export interface ResourceCommand {
  command: string;
  description: string;
}

/** Запись «Склада»: проект/ссылка/скилл/плагин со списком своих команд. */
export interface ResourceItem {
  id: string;
  name: string;
  url: string;
  kind: ResourceKind;
  description: string;
  commands: ResourceCommand[];
  createdAt: string;
  /** Раздел каталога-источника (например, «Дизайн сайтов и интерфейсов»). */
  category?: string;
}

/** Формат файла экспорта `.prmt` (§5.2 — включает папки). */
export interface ExportData {
  version: string;
  exportedAt: string;
  prompts: Prompt[];
  folders: Folder[];
  versions?: PromptVersion[];
}

export type EditorMode = 'view' | 'edit' | 'split';
export type SortKey = 'updated' | 'created' | 'title' | 'usage';

/** Разрешение конфликта при импорте (§5.1). */
export type MergeAction = 'skip' | 'rename' | 'overwrite' | 'duplicate';
