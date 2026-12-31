// История версий промтов: снапшоты, восстановление, нормализация.
// Адаптировано из prompt-engineering ядра форка dzemitryagent (PR #1):
// там версии — полные снапшоты с воспроизводимым resolved-текстом; здесь
// храним редактируемое состояние Prompt, а текст/превью пересчитывает стор.
import type { Prompt, PromptVersion, PromptVersionSnapshot } from '../shared/types';
import { newId } from './promtova';

/** Верхняя граница истории одного промпта — старые версии вытесняются. */
export const MAX_VERSIONS_PER_PROMPT = 30;

/** Снимает редактируемый снапшот промпта (клон коллекций, без служебных полей). */
export const snapshotPrompt = (p: Prompt): PromptVersionSnapshot => ({
  title: p.title,
  tags: [...p.tags],
  preview: p.preview,
  path: p.path,
  content: p.content,
  system: p.system,
  context: p.context,
  output: p.output,
  useTemplate: p.useTemplate,
  vars: { ...p.vars },
  starred: p.starred,
  folder: p.folder,
  icon: p.icon,
  color: p.color,
  background: p.background,
  isPinned: p.isPinned,
  order: p.order,
});

/** Покомпонентное сравнение снапшотов (порядок ключей стабилен: его задаёт snapshotPrompt). */
export const snapshotsEqual = (a: PromptVersionSnapshot, b: PromptVersionSnapshot): boolean =>
  JSON.stringify(a) === JSON.stringify(b);

/** Следующий номер версии для промпта (монотонно растёт). */
export const nextVersionNumber = (versions: PromptVersion[], promptId: string): number =>
  versions.reduce((max, v) => (v.promptId === promptId && v.version > max ? v.version : max), 0) + 1;

/** Оставляет не более MAX_VERSIONS_PER_PROMPT версий промпта, выбрасывая самые старые. */
export const capPromptVersions = (versions: PromptVersion[], promptId: string): PromptVersion[] => {
  const mine = versions.filter((v) => v.promptId === promptId);
  if (mine.length <= MAX_VERSIONS_PER_PROMPT) return versions;
  const drop = new Set(
    [...mine].sort((a, b) => a.version - b.version).slice(0, mine.length - MAX_VERSIONS_PER_PROMPT).map((v) => v.id),
  );
  return versions.filter((v) => !drop.has(v.id));
};

/** Создаёт запись версии из текущего состояния промпта. */
export const createPromptVersion = (
  prompt: Prompt,
  existing: PromptVersion[],
  note = '',
  now: string = new Date().toISOString(),
): PromptVersion => ({
  id: newId(),
  promptId: prompt.id,
  version: nextVersionNumber(existing, prompt.id),
  createdAt: now,
  note,
  snapshot: snapshotPrompt(prompt),
});

/**
 * Восстановление промпта из снапшота: идентичность, createdAt и usageCount
 * живого промпта сохраняются, updatedAt проставляет вызывающий стор.
 */
export const restorePromptFromSnapshot = (prompt: Prompt, snapshot: PromptVersionSnapshot): Prompt => ({
  ...prompt,
  ...snapshot,
  tags: [...snapshot.tags],
  vars: { ...snapshot.vars },
});
