// Контракт моста renderer ↔ main (§2.3). Экспонируется preload через contextBridge.

/** Ключи Zustand-сторов, которые хранятся на диске. */
export type StoreKey = 'promtova-state' | 'promtova-theme';

export interface NativeFileFilter {
  name: string;
  extensions: string[];
}

export interface OpenDialogOptions {
  title?: string;
  filters?: NativeFileFilter[];
  properties?: string[];
  defaultPath?: string;
}

export interface SaveDialogOptions {
  title?: string;
  filters?: NativeFileFilter[];
  defaultPath?: string;
}

export type UpdateEventName =
  | 'checking'
  | 'update-available'
  | 'download-progress'
  | 'update-downloaded'
  | 'error';

export interface UpdateEvent {
  event: UpdateEventName;
  payload?: { version?: string; percent?: number; message?: string };
}

export interface NativeStoresApi {
  get(key: StoreKey): Promise<string | null>;
  set(key: StoreKey, value: string | object): Promise<boolean | void>;
  /** Инкрементальный патч базы (без structured clone всего состояния). */
  patch?(key: StoreKey, patch: unknown): Promise<boolean>;
  remove(key: StoreKey): Promise<void>;
}

export interface NativeFileApi {
  showOpenDialog(opts: OpenDialogOptions): Promise<string[] | null>;
  showSaveDialog(opts: SaveDialogOptions): Promise<string | null>;
  readText(filePath: string): Promise<string>;
  writeText(filePath: string, content: string): Promise<void>;
}

export type CatalogFetchResult =
  | { ok: true; text: string }
  | { ok: false; error: string };

export interface NativeCatalogApi {
  /** Скачивает каталог промтов из репозитория через main-процесс. */
  fetch(): Promise<CatalogFetchResult>;
}

export interface NativeAppApi {
  isElectron: boolean;
  /** Абсолютный путь к файлу данных (в Electron) или null в веб-режиме. */
  dataPath: string | null;
  version: string | null;
  onUpdateEvent(cb: (e: UpdateEvent) => void): () => void;
  downloadUpdate(): Promise<void>;
  installUpdate(): Promise<void>;
  /** Открывает внешний URL в системном браузере (в Electron); в вебе не нужен. */
  openExternal(url: string): Promise<void>;
}

export interface NativeClipboardApi {
  /** Записывает текст в системный буфер (main-процесс, electron.clipboard). */
  writeText(text: string): Promise<boolean>;
}

export type GithubReadmeResult =
  | { ok: true; text: string }
  | { ok: false; error: string };

export interface NativeGithubApi {
  /** Скачивает README (только raw.githubusercontent.com, путь вида owner/repo/branch/README.md) через main — в обход CSP. */
  fetchReadme(url: string): Promise<GithubReadmeResult>;
  /** Скачивает произвольный текстовый файл репозитория (коллекции промтов) через main. */
  fetchText(url: string): Promise<GithubReadmeResult>;
  /** GET api.github.com по пути вида /repos/{owner}/{repo}/... через main. */
  apiGet?(path: string): Promise<GithubReadmeResult>;
}

export interface PromtovaApi {
  stores: NativeStoresApi;
  file: NativeFileApi;
  catalog: NativeCatalogApi;
  app: NativeAppApi;
  /** Optional: отсутствует в старых preload и веб-режиме. */
  clipboard?: NativeClipboardApi;
  /** Optional: отсутствует в старых preload и веб-режиме. */
  github?: NativeGithubApi;
}

declare global {
  interface Window {
    /** Отсутствует в веб-режиме и в vitest — там работает in-memory адаптер. */
    promtova?: PromtovaApi;
  }
}
