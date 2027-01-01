// Загрузка текстовых файлов с raw.githubusercontent.com.
// В Electron — через main-процесс (CSP connect-src 'self' блокирует renderer-fetch),
// в вебе — обычным fetch. Кандидаты веток пробуются по очереди.
const rawCandidates = (repo: string, filePath: string, branch?: string): string[] => {
  const branches = [...new Set([branch, 'main', 'master'].filter(Boolean) as string[])];
  return branches.map((b) => `https://raw.githubusercontent.com/${repo}/${b}/${filePath}`);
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
