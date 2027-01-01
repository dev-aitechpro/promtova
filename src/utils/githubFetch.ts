import { parseTreeFilePrompts, type FetchedPrompt } from './promptCollection';

// Загрузка текстовых файлов с raw.githubusercontent.com.
// В Electron — через main-процесс (CSP connect-src 'self' блокирует renderer-fetch),
// в вебе — обычным fetch. Кандидаты веток пробуются по очереди.
const encodePath = (p: string): string =>
  p.split('/').map((seg) => encodeURIComponent(seg)).join('/');

const rawCandidates = (repo: string, filePath: string, branch?: string): string[] => {
  const branches = [...new Set([branch, 'main', 'master'].filter(Boolean) as string[])];
  return branches.map((b) => `https://raw.githubusercontent.com/${repo}/${b}/${encodePath(filePath)}`);
};

/** Один raw-файл по полному URL (дерево репозитория): мост в Electron, fetch в вебе. */
export const fetchRawText = async (
  url: string,
  fetchFn: typeof fetch = fetch,
): Promise<string> => {
  const bridge =
    typeof window !== 'undefined' ? window.promtova?.github?.fetchText : undefined;
  if (bridge) {
    const res = await bridge(url);
    if (res.ok) return res.text;
    throw new Error(res.error || 'Не удалось загрузить файл');
  }
  const res = await fetchFn(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} при загрузке файла`);
  return res.text();
};

interface TreeEntry {
  path: string;
}

/** Список файлов репозитория (git/trees recursive) через api.github.com. */
export const fetchGithubTreePaths = async (
  repo: string,
  branch?: string,
  fetchFn: typeof fetch = fetch,
): Promise<{ paths: TreeEntry[]; branch: string }> => {
  const branches = [...new Set([branch, 'main', 'master'].filter(Boolean) as string[])];
  const bridge =
    typeof window !== 'undefined' ? window.promtova?.github?.apiGet : undefined;
  for (const b of branches) {
    const path = `/repos/${repo}/git/trees/${encodeURIComponent(b)}?recursive=1`;
    if (bridge) {
      const res = await bridge(path);
      if (res.ok) {
        const j = JSON.parse(res.text) as { tree?: Array<{ path: string; type: string }> };
        return {
          paths: (j.tree || []).filter((t) => t.type === 'blob').map((t) => ({ path: t.path })),
          branch: b,
        };
      }
      continue;
    }
    const res = await fetchFn(`https://api.github.com${path}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (res.ok) {
      const j = (await res.json()) as { tree?: Array<{ path: string; type: string }> };
      return {
        paths: (j.tree || []).filter((t) => t.type === 'blob').map((t) => ({ path: t.path })),
        branch: b,
      };
    }
  }
  throw new Error('Не удалось получить дерево репозитория');
};

export const buildRawUrl = (repo: string, branch: string, filePath: string): string =>
  `https://raw.githubusercontent.com/${repo}/${branch}/${encodePath(filePath)}`;

/** Служебные файлы репозитория — не промты, в tree-синке пропускаем. */
const NON_PROMPT_BASENAMES = new Set([
  'readme.md', 'contributing.md', 'security.md', 'license', 'license.md',
  'code_of_conduct.md', 'sponsors.md', 'pull_request_template.md', 'changelog.md',
]);

export interface GithubTreeFetchResult {
  prompts: FetchedPrompt[];
  filesFetched: number;
  filesTotal: number;
}

/**
 * Tree-синк: скачивает все текстовые файлы репозитория (md/txt/csv, кроме
 * служебных) с параллельностью 8 и парсит каждый в промты.
 */
export const fetchGithubTreePrompts = async (
  repo: string,
  opts: { prefix?: string; branch?: string; fetchFn?: typeof fetch } = {},
): Promise<GithubTreeFetchResult> => {
  const { paths, branch } = await fetchGithubTreePaths(repo, opts.branch, opts.fetchFn);
  const prefix = (opts.prefix || '').replace(/^\/+/, '');
  const files = paths
    .map((p) => p.path)
    .filter((p) => /\.(md|markdown|txt|csv)$/i.test(p))
    .filter((p) => !p.startsWith('.github/'))
    .filter((p) => !NON_PROMPT_BASENAMES.has((p.split('/').pop() || '').toLowerCase()))
    .filter((p) => !prefix || p.startsWith(prefix.endsWith('/') ? prefix : prefix + '/') || p === prefix);

  const prompts: FetchedPrompt[] = [];
  let filesFetched = 0;
  let cursor = 0;
  const worker = async () => {
    while (cursor < files.length) {
      const filePath = files[cursor++];
      try {
        const text = await fetchRawText(buildRawUrl(repo, branch, filePath), opts.fetchFn);
        filesFetched++;
        prompts.push(...parseTreeFilePrompts(filePath, text));
      } catch {
        // файл недоступен — пропускаем, соберём остальные
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  return { prompts, filesFetched, filesTotal: files.length };
};

export const fetchGithubFile = async (
  repo: string,
  filePath: string,
  branch?: string,
  fetchFn: typeof fetch = fetch,
): Promise<{ text: string; branch: string }> => {
  const candidates = rawCandidates(repo, filePath, branch);
  const bridge =
    typeof window !== 'undefined' ? window.promtova?.github?.fetchText : undefined;
  for (const url of candidates) {
    if (bridge) {
      const res = await bridge(url);
      if (res.ok) {
        const b = url.split('/')[5] || '';
        return { text: res.text, branch: b };
      }
      continue;
    }
    const res = await fetchFn(url);
    if (res.ok) return { text: await res.text(), branch: url.split('/')[5] || '' };
  }
  throw new Error('Файл не найден ни в одной стандартной ветке');
};

/** Разбор входной строки пользователя: «owner/repo» или URL github.com. */
export const parseGithubRepoInput = (
  input: string,
): { repo: string; url: string } | null => {
  const m = input
    .trim()
    .match(/(?:github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?(?:[\s/?#]|$)/);
  if (!m) return null;
  const repo = `${m[1]}/${m[2]}`;
  return { repo, url: `https://github.com/${repo}` };
};
