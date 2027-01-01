// Ambient-декларации для CommonJS-модулей Electron (electron/*.cjs),
// импортируемых из vitest-тестов. Нужны, чтобы `tsc --noEmit` (§12.1 ТЗ)
// не падал на отсутствии типов у .cjs-файлов, которые лежат вне `include`.

declare module '*/electron/storeService.cjs' {
  export const STORE_KEYS: string[];
  export function createStoreService(
    store: {
      get(key: string): unknown;
      set(key: string, value: unknown): void;
      delete(key: string): void;
    },
    dataStore?: {
      get(key: string): unknown;
      set(key: string, value: unknown): void;
      delete(key: string): void;
    },
  ): {
    get(key: string): string | null;
    set(key: string, value: unknown): boolean;
    patch(key: string, patch: unknown): boolean;
    remove(key: string): boolean;
  };
  export function applyPatch(current: unknown, patch: unknown): unknown;
  export function createStore(): unknown;
  export function registerStoreHandlers(ipcMain: unknown, store: unknown): void;
}

declare module '*/electron/builtinCollections.cjs' {
  export const COLLECTIONS_FOLDER: string;
  export const BUNDLE_VERSION: number;
  export const MARKER_KEY: string;
  export const PERSIST_VERSION: number;
  export const DEFAULT_BUNDLE_PATH: string;
  export interface BuiltinCollectionsBundle {
    version: number;
    folder?: Record<string, unknown>;
    sources: Record<string, unknown>[];
    prompts: Record<string, unknown>[];
    fresh?: {
      prompts?: Array<Record<string, unknown> & { name?: string }>;
      folders?: Array<Record<string, unknown> & { name?: string }>;
    };
  }
  export function loadBuiltinBundle(bundlePath?: string): BuiltinCollectionsBundle;
  export function mergeBuiltinData(
    persisted: unknown,
    bundle: BuiltinCollectionsBundle,
  ): {
    changed: boolean;
    fresh: boolean;
    addedPrompts: number;
    addedSources: number;
    addedFolder: number;
    persisted: { state: Record<string, unknown>; version: number };
  };
  export function applyBuiltinCollections(
    store: unknown,
    options?: {
      markerKey?: string;
      version?: number;
      bundle?: BuiltinCollectionsBundle;
      bundlePath?: string;
    },
  ): {
    skipped: boolean;
    fresh?: boolean;
    wrote?: boolean;
    addedPrompts?: number;
    addedSources?: number;
    addedFolder?: number;
    error?: string;
  };
}

declare module '*/electron/updater.cjs' {
  export function registerUpdater(
    win: unknown,
    ctx: { ipcMain: unknown; app: { isPackaged: boolean } },
    autoUpdaterOverride?: unknown,
  ): { check: () => void; stop: () => void };
  export const CHECK_INTERVAL_MS: number;
}
