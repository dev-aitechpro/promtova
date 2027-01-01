import { describe, it, expect } from 'vitest';
import {
  fetchGithubReadme,
  githubReadmeCandidates,
  normalizeResourceCommand,
  parseSlashCommands,
} from './resourceCommands';

describe('parseSlashCommands', () => {
  it('читает markdown-таблицы команд с описаниями', () => {
    const text = [
      '| Команда | Что делает |',
      '| --- | --- |',
      '| `/audit` | Полный UX-аудит экрана |',
      '| /polish | Финальная полировка |',
      '| не команда | пропуск |',
    ].join('\n');
    expect(parseSlashCommands(text)).toEqual([
      { command: '/audit', description: 'Полный UX-аудит экрана' },
      { command: '/polish', description: 'Финальная полировка' },
    ]);
  });

  it('таблица: ячейки без литерального слэша не становятся командами', () => {
    const text = [
      '| Model | Что делает |',
      '| --- | --- |',
      '| Platform | описание платформы |',
      '| `/real` | настоящая команда |',
    ].join('\n');
    expect(parseSlashCommands(text)).toEqual([{ command: '/real', description: 'настоящая команда' }]);
  });

  it('читает заголовки и списки с инлайн-кодом', () => {
    const text = [
      '## `/init` — собрать контекст продукта',
      '- `/animate`: добавить осмысленные анимации',
      '- `/critique` — эвристический обзор UX',
      'Используйте `/document` для генерации DESIGN.md',
    ].join('\n');
    const cmds = parseSlashCommands(text);
    expect(cmds).toContainEqual({ command: '/init', description: 'собрать контекст продукта' });
    expect(cmds).toContainEqual({ command: '/animate', description: 'добавить осмысленные анимации' });
    expect(cmds).toContainEqual({ command: '/critique', description: 'эвристический обзор UX' });
    expect(cmds.some((c) => c.command === '/document')).toBe(true);
  });

  it('голые упоминания в прозе тоже находятся с хвостом строки как описанием', () => {
    const cmds = parseSlashCommands('Просто запустите /deploy когда всё готово');
    expect(cmds[0].command).toBe('/deploy');
    expect(cmds[0].description).toContain('когда всё готово');
  });

  it('не ловит пути, URL и служебные слова', () => {
    const text = [
      'Смотрите https://example.com/docs/guide и /usr/bin/env',
      'Файл лежит в /home/user/project',
    ].join('\n');
    const cmds = parseSlashCommands(text);
    expect(cmds.map((c) => c.command)).not.toContain('/usr');
    expect(cmds.map((c) => c.command)).not.toContain('/home');
    expect(cmds.map((c) => c.command)).not.toContain('/docs');
  });

  it('в прозе не ловит заглавные слова, теги и служебные разделы', () => {
    const text = [
      'See /Commands and /Steer sections, e.g. </summary> or /docs',
      'Настоящая команда /real-cmd работает так',
    ].join('\n');
    const cmds = parseSlashCommands(text).map((c) => c.command);
    expect(cmds).toEqual(['/real-cmd']);
  });

  it('дедуплицирует команды и предпочитает непустое описание', () => {
    const text = ['`/audit`', '- `/audit` — аудит с описанием', '`/audit` — другое описание'].join('\n');
    const cmds = parseSlashCommands(text);
    expect(cmds).toHaveLength(1);
    expect(cmds[0].description).toBe('аудит с описанием');
  });
});

describe('normalizeResourceCommand', () => {
  it('приводит к ведущему слэшу и срезает пунктуацию/бэктики', () => {
    expect(normalizeResourceCommand('audit')).toBe('/audit');
    expect(normalizeResourceCommand('`/polish`,')).toBe('/polish');
    expect(normalizeResourceCommand('/cmd:arg')).toBe('/cmd:arg');
    expect(normalizeResourceCommand('не команда')).toBe('');
    expect(normalizeResourceCommand('')).toBe('');
  });
});

describe('githubReadmeCandidates / fetchGithubReadme', () => {
  it('строит кандидаты main/master и учитывает ветку из /tree/', () => {
    expect(githubReadmeCandidates('https://github.com/pbakaus/impeccable')).toEqual([
      'https://raw.githubusercontent.com/pbakaus/impeccable/main/README.md',
      'https://raw.githubusercontent.com/pbakaus/impeccable/master/README.md',
    ]);
    expect(githubReadmeCandidates('https://github.com/o/r/tree/dev/x')[0]).toContain('/dev/README.md');
    expect(githubReadmeCandidates('https://example.com/not-github')).toEqual([]);
  });

  it('fetchGithubReadme в Electron идёт через мост, а не fetch', async () => {
    const bridge = {
      fetchReadme: async (u: string) =>
        u.includes('/master/') ? { ok: true as const, text: 'BRIDGED' } : { ok: false as const, error: '404' },
    };
    const w = window as unknown as { promtova?: unknown };
    const prev = w.promtova;
    w.promtova = { github: bridge };
    const fetchFn = (async () => {
      throw new Error('fetch не должен вызываться при живом мосте');
    }) as unknown as typeof fetch;
    try {
      await expect(fetchGithubReadme('https://github.com/o/r', fetchFn)).resolves.toBe('BRIDGED');
    } finally {
      w.promtova = prev;
    }
  });

  it('fetchGithubReadme пробует ветки по очереди', async () => {
    const calls: string[] = [];
    const fakeFetch = (async (input: unknown) => {
      calls.push(String(input));
      const ok = String(input).includes('/master/');
      return { ok, text: async () => 'README TEXT' } as Response;
    }) as typeof fetch;
    await expect(fetchGithubReadme('https://github.com/o/r', fakeFetch)).resolves.toBe('README TEXT');
    expect(calls).toHaveLength(2);
  });
});
