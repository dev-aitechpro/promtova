import { describe, it, expect } from 'vitest';
import { mergeSyncedPrompts, hashContent } from './promptSync';
import type { PromptSource } from '../shared/types';

const source: PromptSource = {
  id: 'src1',
  name: 'Test Collection',
  repo: 'owner/repo',
  url: 'https://github.com/owner/repo',
  filePath: 'README.md',
  format: 'sections',
  category: 'Тест',
  enabled: true,
  createdAt: '2026-09-01T00:00:00Z',
};
const NOW = '2026-12-20T00:00:00Z';

const fetched = [
  { externalId: 'doctor', title: 'Doctor', content: 'You are a doctor with long clinical experience and careful advice.' },
  { externalId: 'chef', title: 'Chef', content: 'You are a chef who invents recipes from seasonal products every day.' },
];

describe('mergeSyncedPrompts', () => {
  it('добавляет новые промты в папку коллекций с метаданными источника', () => {
    const r = mergeSyncedPrompts([], source, fetched, NOW);
    expect(r.added).toBe(2);
    expect(r.prompts).toHaveLength(2);
    expect(r.prompts[0].folder).toBe('Коллекции GitHub');
    expect(r.prompts[0].path).toBe('Коллекции GitHub/Doctor');
    expect(r.prompts[0].tags).toContain('owner/repo');
    expect(r.prompts[0].tags).toContain('github-sync');
    expect(r.prompts[0].source?.externalId).toBe('doctor');
    expect(r.prompts[0].source?.contentHash).toBe(hashContent('Doctor\n---\n' + fetched[0].content));
  });

  it('не трогает отредактированный пользователем промт, обновляет нетронутый', () => {
    const first = mergeSyncedPrompts([], source, fetched, NOW).prompts;
    // пользователь отредактировал Doctor вручную
    const edited = first.map((p) =>
      p.source?.externalId === 'doctor' ? { ...p, content: 'МОЙ РУЧНОЙ ТЕКСТ ПРОМЕТА' } : p,
    );
    const upstreamV2 = [
      { ...fetched[0], content: 'Новая версия от источника для доктора с обновлёнными инструкциями.' },
      { ...fetched[1], content: 'Новая версия рецептов от источника с сезонными продуктами и шагами.' },
    ];
    const r = mergeSyncedPrompts(edited, source, upstreamV2, NOW);
    expect(r.skippedEdited).toBe(1);
    expect(r.updated).toBe(1);
    expect(r.prompts.find((p) => p.source?.externalId === 'doctor')?.content).toBe('МОЙ РУЧНОЙ ТЕКСТ ПРОМЕТА');
    expect(r.prompts.find((p) => p.source?.externalId === 'chef')?.content).toBe(upstreamV2[1].content);
  });

  it('легаси externalId без префикса пути матчится с tree-версией без дублей', () => {
    const first = mergeSyncedPrompts([], source, fetched, NOW).prompts;
    const treeFetched = fetched.map((f) => ({
      ...f,
      externalId: `dir/file-${f.externalId}.md::${f.externalId}`,
    }));
    const r = mergeSyncedPrompts(first, source, treeFetched, NOW);
    expect(r.added).toBe(0);
    expect(r.prompts).toHaveLength(2);
    // identity мигрировала на новый externalId
    expect(r.prompts[0].source?.externalId).toBe('dir/file-doctor.md::doctor');
  });

  it('повторный синк без изменений — unchanged, дублей нет', () => {
    const first = mergeSyncedPrompts([], source, fetched, NOW).prompts;
    const r = mergeSyncedPrompts(first, source, fetched, NOW);
    expect(r.added).toBe(0);
    expect(r.updated).toBe(0);
    expect(r.unchanged).toBe(2);
    expect(r.prompts).toHaveLength(2);
  });
});
