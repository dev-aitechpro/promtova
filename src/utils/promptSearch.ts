// Полнотекстовый поиск по промтам: токены запроса должны встретиться
// (каждый хоть где-то), регистр/пунктуация/ё не важны, порядок слов — нет.
// Раньше использовался fuzzyMatch(вся фраза) внутри выбранной папки, поэтому
// ключевые слова из содержания часто «не находились».
import type { Prompt } from '../shared/types';
import { getPromptText } from './promtova';

/**
 * Нормализация для поиска: пунктуация → пробелы одним проходом regex,
 * затем lowercase и ё→е. (Четыре прохода по всему корпусу были главным
 * тормозом первого поиска на базе в тысячи промтов.)
 */
export const normalizeSearchText = (s: string): string =>
  s
    .replace(/[^a-zA-Z0-9а-яА-ЯёЁ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е');

export interface SearchEntry {
  prompt: Prompt;
  title: string;
  tags: string;
  folder: string;
  text: string;
}

/**
 * Строит индекс; нормализованные строки кешируются по объекту промта (WeakMap):
 * правка одного промта не заставляет перенормализовать всю базу из тысяч записей.
 */
const entryCache = new WeakMap<Prompt, SearchEntry>();

export const buildSearchEntry = (p: Prompt): SearchEntry => {
  const cached = entryCache.get(p);
  if (cached) return cached;
  const text = normalizeSearchText(getPromptText(p));
  const title = normalizeSearchText(p.title);
  const entry: SearchEntry = {
    prompt: p,
    title,
    tags: normalizeSearchText(p.tags.join(' ')),
    folder: normalizeSearchText(p.folder),
    text,
  };
  entryCache.set(p, entry);
  return entry;
};

export const buildSearchIndex = (prompts: Prompt[]): SearchEntry[] => prompts.map(buildSearchEntry);

const isSubsequence = (needle: string, haystack: string): boolean => {
  let i = 0;
  for (const ch of haystack) {
    if (ch === needle[i]) i++;
    if (i === needle.length) return true;
  }
  return i === needle.length;
};

const countOccurrences = (haystack: string, needle: string): number => {
  let count = 0;
  let idx = 0;
  while (count < 3) {
    const found = haystack.indexOf(needle, idx);
    if (found === -1) break;
    count++;
    idx = found + needle.length;
  }
  return count;
};

/**
 * Оценка соответствия записи запросу; null = не совпал хотя бы один токен.
 * Веса: название важнее тегов, теги важнее папки, папка важнее текста.
 */
export const scoreSearchEntry = (entry: SearchEntry, tokens: string[]): number | null => {
  const shortFields = `${entry.title} ${entry.tags} ${entry.folder}`;
  let score = 0;
  for (const token of tokens) {
    let tokenScore = 0;
    if (entry.title.includes(token)) tokenScore += 5;
    if (entry.tags.includes(token)) tokenScore += 3;
    if (entry.folder.includes(token)) tokenScore += 2;
    tokenScore += countOccurrences(entry.text, token);
    if (tokenScore === 0 && token.length >= 3) {
      // Fuzzy-фолбэк ТОЛЬКО по коротким полям (заголовок/теги/папка): подпоследовательность
      // по всему тексту давала тысячи ложных совпадений и минуты скана на больших базах.
      if (shortFields.indexOf(token[0]) !== -1 && isSubsequence(token, shortFields)) tokenScore += 0.5;
    }
    if (tokenScore === 0) return null;
    score += tokenScore;
  }
  return score;
};

export interface ScoredPrompt {
  prompt: Prompt;
  score: number;
}

/** Ищет по всему индексу (все промты, без привязки к папке); сортировка по релевантности. */
export const searchPrompts = (index: SearchEntry[], query: string): ScoredPrompt[] => {
  const tokens = normalizeSearchText(query).split(' ').filter(Boolean);
  if (!tokens.length) return index.map((e) => ({ prompt: e.prompt, score: 0 }));
  const scored: ScoredPrompt[] = [];
  for (const entry of index) {
    const score = scoreSearchEntry(entry, tokens);
    if (score !== null) scored.push({ prompt: entry.prompt, score });
  }
  const times = new Map(scored.map((s) => [s.prompt.id, Date.parse(s.prompt.updatedAt) || 0]));
  return scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (times.get(b.prompt.id) ?? 0) - (times.get(a.prompt.id) ?? 0);
  });
};
