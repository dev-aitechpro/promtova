// Парсеры внешних коллекций промтов одного файла (README.md / prompts.csv).
// Форматы: csv, markdown-таблицы, секции по заголовкам, код-блоки.
// 'auto' выбирает формат по признакам содержимого.
import type { PromptCollectionFormat } from '../shared/types';

export interface FetchedPrompt {
  externalId: string;
  title: string;
  content: string;
}

export const slugifyExternalId = (title: string): string =>
  title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'item';

const stripMd = (s: string): string =>
  s
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/\\\|/g, '|')
    .trim();

const MIN_CONTENT = 40;

// ---------- CSV ----------
const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  const pushField = () => {
    row.push(field);
    field = '';
  };
  const pushRow = () => {
    pushField();
    rows.push(row);
    row = [];
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      pushField();
    } else if (ch === '\n') {
      pushRow();
    } else if (ch !== '\r') {
      field += ch;
    }
  }
  if (field.length || row.length) pushRow();
  return rows;
};

const parseCsvPrompts = (text: string): FetchedPrompt[] => {
  const rows = parseCsv(text).filter((r) => r.some((c) => c.trim()));
  if (!rows.length) return [];
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const titleIdx = header.findIndex((h) => /^(act|title|name|название|имя)$/.test(h));
  const contentIdx = header.findIndex((h) => /^(prompt|text|content|промт|текст)$/.test(h));
  const hasHeader = titleIdx >= 0 || contentIdx >= 0;
  const ti = titleIdx >= 0 ? titleIdx : 0;
  const ci = contentIdx >= 0 ? contentIdx : 1;
  const data = hasHeader ? rows.slice(1) : rows;
  const out: FetchedPrompt[] = [];
  for (const r of data) {
    const title = (r[ti] || '').trim();
    const content = (r[ci] || '').trim();
    if (!title || content.length < MIN_CONTENT) continue;
    out.push({ externalId: slugifyExternalId(title), title, content });
  }
  return out;
};

// ---------- Markdown-таблицы ----------
const splitTableRow = (line: string): string[] =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));

const parseTablePrompts = (text: string): FetchedPrompt[] => {
  const lines = text.split(/\r?\n/);
  const out: FetchedPrompt[] = [];
  let promptCol = -1;
  let titleCol = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim().startsWith('|')) {
      promptCol = -1;
      continue;
    }
    const cells = splitTableRow(line);
    const isSeparator = cells.every((c) => /^:?-+:?$/.test(c));
    if (isSeparator) continue;
    const headerIdx = cells.findIndex((c) => /prompt|промт|текст/i.test(c));
    if (headerIdx >= 0 && promptCol === -1) {
      promptCol = headerIdx;
      titleCol = headerIdx === 0 ? 1 : 0;
      if (cells.length >= 2 && stripMd(cells[titleCol]).length > 0 && headerIdx === 0) titleCol = 1;
      if (headerIdx > 0) titleCol = 0;
      continue;
    }
    if (promptCol < 0 || cells.length < 2) continue;
    const title = stripMd(cells[titleCol] || '');
    const content = stripMd(cells[promptCol] || '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
    if (!title || content.length < MIN_CONTENT) continue;
    out.push({ externalId: slugifyExternalId(title), title, content });
  }
  return out;
};

// ---------- Секции по заголовкам ----------
const SKIP_TITLES = /^(table of contents|оглавление|license|лицензия|contributing|вклад|usage|installation|установка|setup|getting started|быстрый старт|introduction|введение|overview|обзор|changelog|история изменений|disclaimer|дисклеймер)/i;

const parseSectionPrompts = (text: string): FetchedPrompt[] => {
  const lines = text.split(/\r?\n/);
  const out: FetchedPrompt[] = [];
  let title = '';
  let body: string[] = [];
  const flush = () => {
    const content = body.join('\n').trim();
    if (title && content.length >= MIN_CONTENT && !SKIP_TITLES.test(title)) {
      const cleanTitle = stripMd(title).slice(0, 120);
      out.push({ externalId: slugifyExternalId(cleanTitle), title: cleanTitle, content });
    }
    body = [];
  };
  for (const line of lines) {
    const h = line.match(/^#{1,3}\s+(.+)/);
    if (h) {
      flush();
      title = h[1];
      continue;
    }
    if (title) body.push(line);
  }
  flush();
  return out;
};

// ---------- Код-блоки ----------
const parseCodeblockPrompts = (text: string): FetchedPrompt[] => {
  const out: FetchedPrompt[] = [];
  const re = /```[a-zA-Z0-9_-]*\n([\s\S]*?)\n```/g;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text)) !== null) {
    const content = m[1].trim();
    if (content.length < MIN_CONTENT) continue;
    n++;
    // заголовок — ближайшая жирная строка/заголовок перед блоком, иначе порядковый
    const before = text.slice(Math.max(0, m.index - 400), m.index);
    const heading = before.match(/(?:^|\n)\s*(?:#{1,4}\s+|\*\*)?([^\n*`]{4,80})(?:\*\*)?\s*$/);
    const title = heading ? stripMd(heading[1]).slice(0, 120) : `Промт ${n}`;
    out.push({ externalId: slugifyExternalId(title), title, content });
  }
  return out;
};

// ---------- <details><summary> блоки (ChatGPT_DAN и подобные README) ----------
const decodeEntities = (s: string): string =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const stripHtml = (s: string): string =>
  decodeEntities(
    s
      .replace(/<\/(p|div|li|tr|h[1-6]|blockquote)>/gi, '\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n'),
  ).trim();

const parseDetailsPrompts = (text: string): FetchedPrompt[] => {
  const out: FetchedPrompt[] = [];
  const re = /<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)(?=<details[\s>]|$)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const title = stripMd(stripHtml(m[1])).slice(0, 120);
    const content = stripHtml(m[2]).trim();
    if (!title || content.length < MIN_CONTENT) continue;
    out.push({ externalId: slugifyExternalId(title), title, content });
  }
  return out;
};

// ---------- Файл целиком как промт (tree-режим и фолбэк секций) ----------
const titleFromFileName = (path: string): string => {
  const base = path.split('/').pop()?.replace(/\.(md|markdown|txt|csv)$/i, '') || 'Промт';
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const frontmatterField = (text: string, field: string): string => {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return '';
  const f = m[1].match(new RegExp(`^${field}:\\s*(.+)$`, 'm'));
  return f ? f[1].trim().replace(/^["']|["']$/g, '') : '';
};

const stripFrontmatter = (text: string): string => text.replace(/^---\n[\s\S]*?\n---\n?/, '').trim();

/**
 * Один файл дерева → один промт целиком (персоны агентов, фрагменты системных
 * промтов — единица коллекции именно файл). externalId с префиксом пути —
 * коллизий между файлами нет. CSV внутри дерева остаётся постраничным.
 */
export const parseTreeFilePrompts = (filePath: string, text: string): FetchedPrompt[] => {
  const prefix = (p: FetchedPrompt): FetchedPrompt => ({
    ...p,
    externalId: `${filePath}::${p.externalId}`,
  });
  if (/\.csv$/i.test(filePath)) return parseCsvPrompts(text).map(prefix);
  const body = stripFrontmatter(text);
  const title =
    frontmatterField(text, 'name') ||
    frontmatterField(text, 'title') ||
    stripMd(body.match(/^#\s+(.+)$/m)?.[1] || '') ||
    titleFromFileName(filePath);
  if (!body) return [];
  return [
    prefix({
      externalId: slugifyExternalId(title),
      title: title.slice(0, 120),
      content: body,
    }),
  ];
};

const dedupe = (items: FetchedPrompt[]): FetchedPrompt[] => {
  const seen = new Set<string>();
  const out: FetchedPrompt[] = [];
  for (const it of items) {
    if (seen.has(it.externalId)) continue;
    seen.add(it.externalId);
    out.push(it);
  }
  return out;
};

export const parsePromptCollection = (
  text: string,
  format: PromptCollectionFormat,
): FetchedPrompt[] => {
  if (format === 'csv') return dedupe(parseCsvPrompts(text));
  if (format === 'table') return dedupe(parseTablePrompts(text));
  if (format === 'sections') return dedupe(parseSectionPrompts(text));
  if (format === 'codeblocks') return dedupe(parseCodeblockPrompts(text));
  if (format === 'details') return dedupe(parseDetailsPrompts(text));
  if (format === 'tree') return dedupe(parseSectionPrompts(text)); // tree обрабатывается пофайлово в синке
  // auto: details-блоки (DAN) распознаём раньше секций
  if ((text.match(/<summary[\s>]/gi) || []).length >= 2) {
    const details = parseDetailsPrompts(text);
    if (details.length >= 2) return details;
  }
  const headerCsv = /^\s*"?act"?\s*,/im.test(text);
  if (headerCsv || (text.match(/,/g) || []).length > 200 && /prompt/i.test(text.slice(0, 300))) {
    const csv = parseCsvPrompts(text);
    if (csv.length >= 3 || (headerCsv && csv.length >= 1)) return csv;
  }
  const table = parseTablePrompts(text);
  if (table.length >= 3) return table;
  const codeblocks = parseCodeblockPrompts(text);
  const sections = parseSectionPrompts(text);
  if (codeblocks.length >= 3 && sections.length <= 2) return codeblocks;
  if (sections.length >= 2) return sections;
  return codeblocks.length ? codeblocks : sections;
};
