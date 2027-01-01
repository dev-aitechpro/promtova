// Парсер slash-команд агента из произвольного текста (README, документация).
// Эвристики под реальные форматы скиллов/плагинов:
//  1) markdown-таблицы: | `/cmd` | описание |
//  2) заголовки:        ## `/cmd` — описание
//  3) списки/инлайн-код: - `/cmd` — описание / : описание
//  4) голые упоминания в прозе: «используйте /cmd для …»
// Описание берётся из той же строки; повтор команды не перезаписывает
// уже найденное непустое описание. Это поисковая эвристика, а не гарантия:
// пользователь видит результат и может удалить лишнее перед сохранением.
import type { ResourceCommand } from '../shared/types';

const CMD_CORE = String.raw`\/[a-z][a-z0-9-]*(?:[:/][a-z0-9][a-z0-9-]*)?`;
const CMD_RE = new RegExp(`^${CMD_CORE}$`, 'i');
const BACKTICK_RE = new RegExp('`(' + CMD_CORE + ')(?:[^`]*)`', 'g');
// Голые упоминания в прозе шумят сильнее всего: требуем строчную команду
// длиной от 2 букв и не после '<' (иначе ловятся теги вида </summary>).
const BARE_RE = /(?<![\w./<])(\/(?=[a-z][a-z0-9-]*[a-z0-9]\b|-?[a-z][a-z0-9-]*-[a-z0-9]+\b)[a-z][a-z0-9-]*(?:[:/][a-z0-9][a-z0-9-]*)?)/g;

const STOPWORDS = new Set([
  'dev', 'usr', 'bin', 'etc', 'home', 'tmp', 'var', 'lib', 'opt', 'proc',
  'sys', 'mnt', 'media', 'root', 'path', 'file', 'a', 'an', 'the',
  'commands', 'command', 'summary', 'impeccable', 'issue', 'issues', 'pull',
  'releases', 'wiki', 'docs', 'doc', 'readme', 'license', 'contributing',
  'changelog', 'examples', 'example', 'main', 'master', 'tree', 'blob',
]);

const cleanDesc = (raw: string): string =>
  raw
    .trim()
    .replace(/^[-–—:·|]+\s*/, '')
    .replace(/[*_`]+$/, '')
    .trim()
    .slice(0, 220);

/** Нормализует команду: ведущий слэш, без хвостовой пунктуации и бэктиков. */
export const normalizeResourceCommand = (raw: string): string => {
  const cmd = raw
    .trim()
    .replace(/[.,;:!]+$/, '')
    .replace(/^[`*_]+/, '')
    .replace(/[`*_]+$/, '')
    .replace(/[.,;:!]+$/, '');
  if (!cmd) return '';
  const withSlash = cmd.startsWith('/') ? cmd : `/${cmd}`;
  return CMD_RE.test(withSlash) ? withSlash : '';
};

export const parseSlashCommands = (text: string): ResourceCommand[] => {
  const byCommand = new Map<string, ResourceCommand>();
  const add = (rawCmd: string, rawDesc: string) => {
    const command = normalizeResourceCommand(rawCmd);
    if (!command) return;
    const bare = command.slice(1).split(/[:/]/)[0].toLowerCase();
    if (STOPWORDS.has(bare)) return;
    const description = cleanDesc(rawDesc);
    const existing = byCommand.get(command.toLowerCase());
    if (!existing) {
      byCommand.set(command.toLowerCase(), { command, description });
    } else if (!existing.description && description) {
      existing.description = description;
    }
  };

  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // 1) Markdown-таблица (ячейка обязана буквально начинаться со слэша —
    // иначе normalize дорисует слэш любому слову вроде «Model»)
    if (trimmed.startsWith('|')) {
      const cells = trimmed.split('|').map((c) => c.trim()).filter((c, i, arr) => !(i === 0 || i === arr.length - 1) || c !== '');
      const cmdCell = cells.find((c) => {
        const stripped = c.replace(/^[`*_]+/, '').replace(/[`*_]+$/, '');
        return stripped.startsWith('/') && !!normalizeResourceCommand(stripped);
      });
      if (cmdCell) {
        const idx = cells.indexOf(cmdCell);
        const desc = cells[idx + 1] && !/^:?-+:?$/.test(cells[idx + 1]) ? cells[idx + 1] : '';
        add(cmdCell, desc.replace(/`/g, ''));
        continue;
      }
    }

    // 2) Заголовок целиком про команду
    const heading = trimmed.match(/^#{1,6}\s+`?(\/[a-z][\w:/-]*)`?\s*(.*)$/);
    if (heading) {
      add(heading[1], heading[2]);
      continue;
    }

    // 3) Инлайн-код в списках и прозе + описание после него в той же строке
    BACKTICK_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    let foundInline = false;
    while ((m = BACKTICK_RE.exec(line)) !== null) {
      foundInline = true;
      add(m[1], line.slice(m.index + m[0].length));
    }
    if (foundInline) continue;

    // 4) Голые упоминания: /cmd в начале или после пробела, не часть пути/URL
    BARE_RE.lastIndex = 0;
    while ((m = BARE_RE.exec(line)) !== null) {
      add(m[1], line.slice(m.index + m[0].length));
    }
  }

  return [...byCommand.values()];
};

/** Кандидаты raw-URL README репозитория GitHub (ветка из /tree/<branch>/, иначе main/master). */
export const githubReadmeCandidates = (url: string): string[] => {
  const m = url.trim().match(/github\.com\/([^/\s]+)\/([^/\s]+?)(?:\.git)?(?:\/tree\/([^\s/]+))?(?:[\s/?#]|$)/i);
  if (!m) return [];
  const [, owner, repo, branch] = m;
  const branches = [...new Set([branch, 'main', 'master'].filter(Boolean) as string[])];
  return branches.map((b) => `https://raw.githubusercontent.com/${owner}/${repo}/${b}/README.md`);
};

/**
 * Скачивает README репозитория по очереди в кандидатах; бросает, если ни один не ответил.
 * В Electron ходит через main-процесс (CSP connect-src 'self' блокирует renderer-fetch),
 * в вебе — обычным fetch.
 */
export const fetchGithubReadme = async (
  url: string,
  fetchFn: typeof fetch = fetch,
): Promise<string> => {
  const candidates = githubReadmeCandidates(url);
  if (!candidates.length) throw new Error('Не похоже на ссылку GitHub-репозитория');
  const bridge =
    typeof window !== 'undefined' ? window.promtova?.github?.fetchReadme : undefined;
  for (const candidate of candidates) {
    if (bridge) {
      const res = await bridge(candidate);
      if (res.ok) return res.text;
      continue;
    }
    const res = await fetchFn(candidate);
    if (res.ok) return await res.text();
  }
  throw new Error('README не найден ни в одной стандартной ветке');
};
