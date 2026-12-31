import { describe, it, expect } from 'vitest';
import { adaptVariableValue } from './promtova';

describe('adaptVariableValue', () => {
  it('обрезает пробелы и снимает окружающую пару кавычек', () => {
    expect(adaptVariableValue('  "https://example.com"  ')).toBe('https://example.com');
    expect(adaptVariableValue('«условие задачи»')).toBe('условие задачи');
    expect(adaptVariableValue("'single'")).toBe('single');
    expect(adaptVariableValue('“curly”')).toBe('curly');
    // кавычки только с одной стороны не трогаем
    expect(adaptVariableValue('"незакрытая')).toBe('"незакрытая');
  });

  it('чинит ссылки и сайты без схемы, но не трогает файлы, e-mail и обычный текст', () => {
    expect(adaptVariableValue('www.example.com/path')).toBe('https://www.example.com/path');
    expect(adaptVariableValue('example.com')).toBe('https://example.com');
    expect(adaptVariableValue('sub.site.ru/docs/page')).toBe('https://sub.site.ru/docs/page');
    expect(adaptVariableValue('https://already.ok/x')).toBe('https://already.ok/x');
    expect(adaptVariableValue('user@mail.com')).toBe('user@mail.com');
    expect(adaptVariableValue('report.pdf')).toBe('report.pdf');
    expect(adaptVariableValue('обычный текст без ссылки')).toBe('обычный текст без ссылки');
  });

  it('нормализует переносы, хвостовые пробелы и пустые строки', () => {
    expect(adaptVariableValue('a\r\nb\rc')).toBe('a\nb\nc');
    expect(adaptVariableValue('строка   \nвторая\t \n\n\n\nтретья')).toBe('строка\nвторая\n\nтретья');
    expect(adaptVariableValue('\n\n  привет  \n\n')).toBe('привет');
  });

  it('убирает zero-width/BOM и схлопывает множественные пробелы в однострочном вводе', () => {
    expect(adaptVariableValue('a​b﻿c')).toBe('abc');
    expect(adaptVariableValue('условие   с    лишними     пробелами')).toBe('условие с лишними пробелами');
    // многострочный текст пробелы внутри строк не схлопывает
    expect(adaptVariableValue('a  b\nc  d')).toBe('a  b\nc  d');
  });

  it('пустое и пробельное значение становится пустой строкой', () => {
    expect(adaptVariableValue('')).toBe('');
    expect(adaptVariableValue('   \n  ')).toBe('');
    expect(adaptVariableValue('""')).toBe('');
  });
});
