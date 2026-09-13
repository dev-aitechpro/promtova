// Тесты утилиты адаптивного названия промта (ЦЕЛЬ 1, §6.1).
import { describe, it, expect } from 'vitest';
import { fitPromptTitle } from './textFit';

// jsdom не даёт реальной геометрии — подменяем геттеры на элементе.
// Модель детерминированная: clientWidth и scrollHeight фиксированы, поэтому
// число строк = round(scrollHeight / (fontSize * 1.25)) легко предсказать.
const makeEl = (opts: { width: number; scrollHeight: number }): HTMLElement => {
  const el = document.createElement('div');
  Object.defineProperty(el, 'clientWidth', {
    configurable: true,
    get: () => opts.width,
  });
  Object.defineProperty(el, 'scrollHeight', {
    configurable: true,
    get: () => opts.scrollHeight,
  });
  return el;
};

describe('fitPromptTitle', () => {
  it('возвращает maxFontSize/truncated при нулевой ширине без падений (jsdom)', () => {
    const el = makeEl({ width: 0, scrollHeight: 40 });
    const res = fitPromptTitle(el, 'Длинное название');
    expect(res.fontSize).toBe(16);
    expect(res.truncated).toBe(true);
  });

  it('показывает короткое название без усечения (одна строка влезает)', () => {
    // одна строка на 16px: lines = round(20 / (16*1.25)) = 1 <= 2
    const el = makeEl({ width: 200, scrollHeight: 20 });
    const res = fitPromptTitle(el, 'Короткое');
    expect(res.truncated).toBe(false);
    expect(res.fontSize).toBe(16);
  });

  it('среднее название помещается (2 строки на maxFontSize)', () => {
    // lines = round(30 / 20) = 2 <= maxLines -> не усекается
    const el = makeEl({ width: 200, scrollHeight: 30 });
    const res = fitPromptTitle(el, 'Средняя длина названия');
    expect(res.truncated).toBe(false);
  });

  it('очень длинное название (>200) не влезает даже на minFontSize -> truncated', () => {
    // огромная "высота": даже minFontSize даст > maxLines строк
    const el = makeEl({ width: 200, scrollHeight: 1000 });
    const long = 'Д'.repeat(300);
    const res = fitPromptTitle(el, long);
    expect(res.truncated).toBe(true);
    expect(res.fontSize).toBe(11);
    // fallback ставит webkit-line-clamp и ellipsis
    expect(el.style.webkitLineClamp).toBe('2');
    expect(el.style.textOverflow).toBe('ellipsis');
  });

  it('одно длинное слово без пробелов: включён word-break, не падает', () => {
    const el = makeEl({ width: 120, scrollHeight: 120 });
    const res = fitPromptTitle(el, 'A'.repeat(150));
    expect(typeof res.fontSize).toBe('number');
    expect(typeof res.truncated).toBe('boolean');
    expect(el.style.wordBreak).toBe('break-word');
    expect(el.style.overflowWrap).toBe('anywhere');
  });

  it('URL-подобное название обрабатывается (перебор без исключений)', () => {
    const el = makeEl({ width: 160, scrollHeight: 90 });
    const res = fitPromptTitle(el, 'https://example.com/very/long/question/path?a=1&b=2');
    expect(typeof res.fontSize).toBe('number');
    expect(typeof res.truncated).toBe('boolean');
  });

  it('пустое название: текстовый контент очищается, не падает', () => {
    const el = makeEl({ width: 200, scrollHeight: 20 });
    const res = fitPromptTitle(el, '');
    expect(res.truncated).toBe(false);
  });
});