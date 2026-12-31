import { describe, it, expect } from 'vitest';
import {
  capPromptVersions,
  createPromptVersion,
  nextVersionNumber,
  restorePromptFromSnapshot,
  snapshotPrompt,
  snapshotsEqual,
  MAX_VERSIONS_PER_PROMPT,
} from './promptVersions';
import { buildExportData, normalizePromptVersion, parseImportFile } from './importExport';
import type { Prompt } from '../shared/types';

const prompt = (over: Partial<Prompt> = {}): Prompt => ({
  id: 'p1',
  title: 'T',
  tags: ['a'],
  preview: 'text',
  path: 'Dev/T',
  content: 'text',
  vars: { name: 'World' },
  starred: false,
  folder: 'Dev',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
  usageCount: 3,
  ...over,
});

describe('снапшоты версий', () => {
  it('snapshotPrompt не включает служебные поля и клонирует коллекции', () => {
    const p = prompt();
    const snap = snapshotPrompt(p);
    expect(snap.content).toBe('text');
    expect(snap).not.toHaveProperty('id');
    expect(snap).not.toHaveProperty('usageCount');
    snap.tags.push('b');
    snap.vars.name = 'Changed';
    expect(p.tags).toEqual(['a']);
    expect(p.vars.name).toBe('World');
  });

  it('snapshotsEqual различает изменения контента и vars', () => {
    const a = snapshotPrompt(prompt());
    expect(snapshotsEqual(a, snapshotPrompt(prompt()))).toBe(true);
    expect(snapshotsEqual(a, snapshotPrompt(prompt({ content: 'other' })))).toBe(false);
    expect(snapshotsEqual(a, snapshotPrompt(prompt({ vars: { name: 'X' } })))).toBe(false);
  });

  it('restore сохраняет id/createdAt/usageCount живого промпта', () => {
    const live = prompt({ content: 'new', usageCount: 9 });
    const restored = restorePromptFromSnapshot(live, snapshotPrompt(prompt({ content: 'old' })));
    expect(restored.id).toBe('p1');
    expect(restored.createdAt).toBe(live.createdAt);
    expect(restored.usageCount).toBe(9);
    expect(restored.content).toBe('old');
  });

  it('nextVersionNumber монотонна и смотрит только свой промпт', () => {
    const v1 = createPromptVersion(prompt(), [], '', '2026-01-01T00:00:00Z');
    const v2 = createPromptVersion(prompt({ content: 'x' }), [v1], '', '2026-01-02T00:00:00Z');
    expect(v1.version).toBe(1);
    expect(v2.version).toBe(2);
    expect(nextVersionNumber([v1, v2], 'other')).toBe(1);
  });

  it('capPromptVersions выбрасывает самые старые сверх лимита', () => {
    const versions = Array.from({ length: MAX_VERSIONS_PER_PROMPT + 5 }, (_, i) =>
      createPromptVersion(prompt(), [], '', `2026-01-${String(i + 1).padStart(2, '0')}T00:00:00Z`),
    ).map((v, i) => ({ ...v, id: `v${i}`, version: i + 1 }));
    const capped = capPromptVersions(versions, 'p1');
    expect(capped).toHaveLength(MAX_VERSIONS_PER_PROMPT);
    expect(capped.map((v) => v.version)).toEqual(
      Array.from({ length: MAX_VERSIONS_PER_PROMPT }, (_, i) => i + 6),
    );
  });
});

describe('экспорт/импорт истории (§5.2)', () => {
  it('buildExportData без версий не добавляет поле versions (старая форма)', () => {
    const data = buildExportData([prompt()], []);
    expect('versions' in data).toBe(false);
  });

  it('round-trip: версии проходят экспорт → parseImportFile без потерь', () => {
    const version = createPromptVersion(prompt(), []);
    const data = buildExportData([prompt()], [], [version]);
    const parsed = parseImportFile(JSON.stringify(data));
    expect(parsed.versions).toHaveLength(1);
    expect(parsed.versions[0].promptId).toBe('p1');
    expect(parsed.versions[0].snapshot.content).toBe('text');
    expect(parsed.versions[0].snapshot.vars).toEqual({ name: 'World' });
    expect(parsed.errors).toEqual([]);
  });

  it('normalizePromptVersion отбрасывает битые записи', () => {
    expect(normalizePromptVersion(null)).toBeNull();
    expect(normalizePromptVersion({ promptId: 'p1' })).toBeNull();
    expect(normalizePromptVersion({ snapshot: {} })).toBeNull();
    const ok = normalizePromptVersion({
      id: 'v9',
      promptId: 'p1',
      version: 3,
      createdAt: '2026-01-01T00:00:00Z',
      note: 'n',
      snapshot: { title: 'T', content: 'hello', folder: 'Dev' },
    });
    expect(ok?.id).toBe('v9');
    expect(ok?.version).toBe(3);
    expect(ok?.snapshot.content).toBe('hello');
  });
});
