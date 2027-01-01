// Логика синка внешней коллекции в базу промтов (чистые функции, без сети).
// Защита правок пользователя: если локальный текст отличается от последнего
// синкнутого хэша — промт не перезаписываем (считаем skippedEdited).
import type { Prompt, PromptSource } from '../shared/types';
import type { FetchedPrompt } from './promptCollection';
import { newId } from './promtova';

export const COLLECTIONS_FOLDER = 'Коллекции GitHub';

/** FNV-1a хэш строки (детерминированно, только для сравнения версий). */
export const hashContent = (s: string): string => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
};

const hashOf = (title: string, content: string) => hashContent(`${title}\n---\n${content}`);

const makePreview = (text: string) =>
  text.replace(/[#*`>_\-[\]]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);

export interface SyncMergeResult {
  prompts: Prompt[];
  added: number;
  updated: number;
  skippedEdited: number;
  unchanged: number;
}

export const mergeSyncedPrompts = (
  existing: Prompt[],
  source: PromptSource,
  fetched: FetchedPrompt[],
  now: string,
): SyncMergeResult => {
  const byExtId = new Map<string, Prompt>();
  const bySlugSuffix = new Map<string, Prompt>();
  for (const p of existing) {
    if (p.source && p.source.sourceId === source.id) {
      byExtId.set(p.source.externalId, p);
      // Легаси (до tree-формата): externalId был голым слагом без префикса пути —
      // матчим по суффиксу, чтобы не плодить дубли при переходе на tree.
      const slug = p.source.externalId.split('::').pop() || p.source.externalId;
      if (!bySlugSuffix.has(slug)) bySlugSuffix.set(slug, p);
    }
  }

  const tagsFor = (extra: string[] = []): string[] => {
    const base = [source.repo, source.category, 'github-sync', ...extra];
    return [...new Set(base.map((t) => t.trim()).filter(Boolean))];
  };

  let added = 0;
  let updated = 0;
  let skippedEdited = 0;
  let unchanged = 0;
  const result = [...existing];

  for (const f of fetched) {
    const current =
      byExtId.get(f.externalId) ??
      bySlugSuffix.get(f.externalId.split('::').pop() || f.externalId);
    const newHash = hashOf(f.title, f.content);
    if (!current) {
      const fresh: Prompt = {
        id: newId(),
        title: f.title,
        tags: tagsFor(),
        preview: makePreview(f.content),
        path: `${COLLECTIONS_FOLDER}/${f.title}`,
        content: f.content,
        vars: {},
        starred: false,
        folder: COLLECTIONS_FOLDER,
        createdAt: now,
        updatedAt: now,
        usageCount: 0,
        source: {
          sourceId: source.id,
          repo: source.repo,
          url: source.url,
          externalId: f.externalId,
          contentHash: newHash,
          syncedAt: now,
        },
      };
      result.push(fresh);
      byExtId.set(f.externalId, fresh);
      added++;
      continue;
    }
    // уже есть в базе
    if (current.source && current.source.contentHash === newHash && current.title === f.title && current.content === f.content) {
      // неизменён контентом; заодно мигрируем externalId на новый (с префиксом пути в tree)
      if (current.source.externalId !== f.externalId) {
        const idx = result.findIndex((p) => p.id === current.id);
        if (idx >= 0) {
          result[idx] = {
            ...current,
            source: { ...current.source, externalId: f.externalId, syncedAt: now },
          };
          byExtId.set(f.externalId, result[idx]);
        }
      }
      unchanged++;
      continue;
    }
    const userEdited = (current.source?.contentHash ?? '') !== hashOf(current.title, current.content);
    if (userEdited) {
      skippedEdited++;
      continue;
    }
    // не трогал пользователь с прошлого синка — обновляем из источника
    const idx = result.findIndex((p) => p.id === current.id);
    const updatedPrompt: Prompt = {
      ...current,
      title: f.title,
      content: f.content,
      preview: makePreview(f.content),
      path: `${COLLECTIONS_FOLDER}/${f.title}`,
      tags: tagsFor(current.tags),
      updatedAt: now,
      source: { ...current.source!, externalId: f.externalId, contentHash: newHash, syncedAt: now },
    };
    if (idx >= 0) result[idx] = updatedPrompt;
    updated++;
  }

  return { prompts: result, added, updated, skippedEdited, unchanged };
};
