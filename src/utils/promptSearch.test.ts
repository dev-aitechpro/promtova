import { describe, it, expect } from 'vitest';
import { buildSearchIndex, normalizeSearchText, searchPrompts } from './promptSearch';
import type { Prompt } from '../shared/types';

const prompt = (over: Partial<Prompt> = {}): Prompt => ({
  id: 'p1',
  title: 'Code Review',
  tags: ['review'],
  preview: '',
  path: 'Dev/Code Review',
  content: 'You are a senior developer. Review the code for bugs and edge cases.',
  vars: {},
  starred: false,
  folder: 'Development',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-02T00:00:00Z',
  usageCount: 0,
  ...over,
});

const prompts = [
  prompt(),
  prompt({
    id: 'p2',
    title: 'Письмо клиенту',
    path: 'Sales/Письмо',
    folder: 'Sales',
    tags: ['sales'],
    content: 'Напиши вежливое письмо про условия поставки и сроки.',
    updatedAt: '2026-01-03T00:00:00Z',
  }),
  prompt({
    id: 'p3',
    title: 'Ёлка',
    path: 'Fun/Ёлка',
    folder: 'Fun',
    tags: [],
    content: 'Рассказ про ёлку и новый год',
    updatedAt: '2026-01-04T00:00:00Z',
  }),
];

describe('normalizeSearchText', () => {
  it('нижний регистр, ё→е, пунктуация в пробелы', () => {
    expect(normalizeSearchText('Senior DEV, ёлка!')).toBe('senior dev елка');
  });
});

describe('searchPrompts (контент, не только заголовок)', () => {
  const index = buildSearchIndex(prompts);

  it('находит по ключевым словам из содержания в любом порядке', () => {
    const r = searchPrompts(index, 'edge senior bugs');
    expect(r.map((x) => x.prompt.id)).toEqual(['p1']);
  });

  it('находит по русским словам из текста, регистр и пунктуация не важны', () => {
    expect(searchPrompts(index, 'ВЕЖЛИВОЕ письмо,').map((x) => x.prompt.id)).toEqual(['p2']);
    expect(searchPrompts(index, 'условия поставки').map((x) => x.prompt.id)).toEqual(['p2']);
  });

  it('ё и е взаимозаменяемы', () => {
    expect(searchPrompts(index, 'елка').map((x) => x.prompt.id)).toEqual(['p3']);
    expect(searchPrompts(index, 'ёлку').map((x) => x.prompt.id)).toEqual(['p3']);
  });

  it('совпадение в заголовке ранжируется выше совпадения в тексте', () => {
    const idx = buildSearchIndex([
      prompt({ id: 'intext', title: 'Other', content: 'alpha в тексте', updatedAt: '2026-02-01T00:00:00Z' }),
      prompt({ id: 'intitle', title: 'Alpha заголовок', content: 'ничего', updatedAt: '2026-01-01T00:00:00Z' }),
    ]);
    expect(searchPrompts(idx, 'alpha').map((x) => x.prompt.id)).toEqual(['intitle', 'intext']);
  });

  it('частичный fuzzy: опечатка/сокращение находит слово', () => {
    // 'devloper' — не подстрока, но подпоследовательность слова developer по порядку букв с пропуском
    expect(searchPrompts(index, 'devloper').map((x) => x.prompt.id)).toContain('p1');
  });

  it('индекс кешируется по объектам: неизменённые промты не перенормализовываются', () => {
    const p1 = prompt({ id: 'c1' });
    const p2 = prompt({ id: 'c2', title: 'Другой' });
    const first = buildSearchIndex([p1, p2]);
    const changed = { ...p2, content: 'совершенно другой текст про море и горы' };
    const second = buildSearchIndex([p1, changed]);
    expect(second[0]).toBe(first[0]); // тот же объект записи
    expect(second[1]).not.toBe(first[1]);
    expect(second[1].text).toContain('море');
  });

  it('нет совпадений — пустой массив; пустой запрос — все', () => {
    expect(searchPrompts(index, 'zzzqqq')).toEqual([]);
    expect(searchPrompts(index, '  ')).toHaveLength(3);
  });
});
