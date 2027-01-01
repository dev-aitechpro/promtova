import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { usePromtovaStore, useUIStore } from '../../store/usePromtovaStore';
import { formatRelative } from '../../utils/promtova';
import { parseGithubRepoInput } from '../../utils/githubFetch';
import type { PromptCollectionFormat, PromptSource } from '../../shared/types';
import { RefreshCw, Trash2, Plus, Globe, Rss } from 'lucide-react';

// =============== Источники коллекций GitHub ===============
// Синк тянет промты из внешних репозиториев в папку «Коллекции GitHub».
// Обновления источника не затирают локально отредактированные промты.

const FORMAT_LABELS: Record<PromptCollectionFormat, string> = {
  auto: 'Авто',
  csv: 'CSV',
  table: 'Таблица',
  sections: 'Секции',
  codeblocks: 'Код-блоки',
  details: 'details-блоки',
  tree: 'Всё дерево репо',
};

const inputStyle: React.CSSProperties = {
  background: 'var(--bg-panel)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
};
const inputCls = 'w-full rounded-lg px-2.5 py-1.5 text-[12.5px] outline-none';

const SourcesModal = () => {
  const { sourcesOpen, closeSources, pushToast } = useUIStore();
  const { promptSources, addPromptSource, deletePromptSource, setPromptSourceEnabled, syncPromptSource, syncAllPromptSources } =
    usePromtovaStore();
  const [showForm, setShowForm] = useState(false);
  const [repoInput, setRepoInput] = useState('');
  const [filePath, setFilePath] = useState('README.md');
  const [format, setFormat] = useState<PromptCollectionFormat>('auto');
  const [category, setCategory] = useState('');
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [syncingAll, setSyncingAll] = useState(false);

  const runSync = async (src: PromptSource) => {
    setSyncingId(src.id);
    const r = await syncPromptSource(src.id);
    setSyncingId(null);
    if (r.error) {
      pushToast({ type: 'error', message: `«${src.name}»: ${r.error}` });
    } else {
      pushToast({
        type: 'success',
        message: `«${src.name}»: добавлено ${r.added}, обновлено ${r.updated}` +
          (r.skippedEdited ? `, пропущено ваших правок: ${r.skippedEdited}` : ''),
      });
    }
  };

  const runSyncAll = async () => {
    setSyncingAll(true);
    const r = await syncAllPromptSources();
    setSyncingAll(false);
    if (r.errors.length && !r.added && !r.updated) {
      pushToast({ type: 'error', message: `Ошибки синка: ${r.errors.length}` });
    } else {
      pushToast({
        type: 'success',
        message: `Коллекции обновлены: добавлено ${r.added}, обновлено ${r.updated}` +
          (r.errors.length ? `, ошибок: ${r.errors.length}` : ''),
      });
    }
  };

  const submitAdd = async (withSync: boolean) => {
    const parsed = parseGithubRepoInput(repoInput);
    if (!parsed) {
      pushToast({ type: 'warning', message: 'Нужна ссылка github.com/owner/repo или owner/repo' });
      return;
    }
    const created = addPromptSource({
      repo: parsed.repo,
      filePath: filePath.trim() || 'README.md',
      format,
      category: category.trim() || undefined,
    });
    if (!created) return;
    setRepoInput('');
    setFilePath('README.md');
    setCategory('');
    setShowForm(false);
    pushToast({ type: 'success', message: `Источник «${created.repo}» добавлен` });
    if (withSync) await runSync(created);
  };

  return (
    <Modal open={sourcesOpen} onClose={closeSources} title="Источники коллекций GitHub" width="760px">
      <div className="space-y-3">
        <p className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Промты из внешних репозиториев синкаются в папку <b>«Коллекции GitHub»</b> и подтягивают
          обновления автоматически при старте приложения (не чаще раза в сутки). Ваши правки
          синкнутых промтов обновления не затрут.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" size="sm" onClick={runSyncAll} disabled={syncingAll || syncingId !== null}>
            <RefreshCw size={12} className={syncingAll ? 'animate-spin' : undefined} />
            {syncingAll ? 'Обновляю…' : 'Обновить все'}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setShowForm((v) => !v)}>
            <Plus size={12} /> Добавить источник
          </Button>
          <span className="ml-auto text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Включено источников: {promptSources.filter((s) => s.enabled).length} из {promptSources.length}
          </span>
        </div>

        {showForm && (
          <div className="space-y-2 rounded-xl border p-3" style={{ borderColor: 'var(--glass-border)', background: 'var(--glass-chrome)' }}>
            <div>
              <label className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }} htmlFor="src-repo">
                Репозиторий (ссылка или owner/repo)
              </label>
              <input
                id="src-repo"
                className={inputCls}
                style={inputStyle}
                value={repoInput}
                onChange={(e) => setRepoInput(e.target.value)}
                placeholder="https://github.com/owner/repo"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }} htmlFor="src-file">
                  Файл с промтами
                </label>
                <input id="src-file" className={inputCls} style={inputStyle} value={filePath} onChange={(e) => setFilePath(e.target.value)} placeholder="README.md" />
              </div>
              <div>
                <label className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }} htmlFor="src-format">
                  Формат
                </label>
                <select id="src-format" className={inputCls} style={inputStyle} value={format} onChange={(e) => setFormat(e.target.value as PromptCollectionFormat)}>
                  {(Object.keys(FORMAT_LABELS) as PromptCollectionFormat[]).map((f) => (
                    <option key={f} value={f}>{FORMAT_LABELS[f]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }} htmlFor="src-cat">
                  Категория / теги
                </label>
                <input id="src-cat" className={inputCls} style={inputStyle} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Например, Дизайн" />
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button variant="primary" size="sm" onClick={() => submitAdd(true)} disabled={!parseGithubRepoInput(repoInput)}>
                Добавить и синхронизировать
              </Button>
              <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setRepoInput(''); }}>
                Отмена
              </Button>
            </div>
          </div>
        )}

        {promptSources.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
            <Rss size={26} style={{ color: 'var(--accent-primary)' }} />
            <p className="mt-2 text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>Нет источников</p>
            <p className="mt-1 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
              Добавьте репозиторий со сборником промтов кнопкой выше
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {promptSources.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border p-3"
                style={{ background: 'var(--glass-elevated)', borderColor: 'var(--glass-border)', opacity: s.enabled ? 1 : 0.6 }}
              >
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>{s.name}</span>
                      {s.category && (
                        <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: 'var(--bg-active)', color: 'var(--text-secondary)' }}>
                          {s.category}
                        </span>
                      )}
                      <span className="rounded-full px-2 py-0.5 font-mono text-[10px]" style={{ background: 'var(--bg-active)', color: 'var(--text-muted)' }}>
                        {FORMAT_LABELS[s.format]}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 truncate font-mono text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                      <Globe size={11} />
                      <span className="truncate">{s.repo} · {s.filePath}</span>
                    </div>
                    <div className="mt-1 text-[11px]" style={{ color: s.lastError ? 'var(--status-error)' : 'var(--text-muted)' }}>
                      {s.lastError
                        ? `Ошибка: ${s.lastError}`
                        : s.lastResult
                          ? `${s.lastResult}${s.lastSyncAt ? ` · ${formatRelative(s.lastSyncAt)}` : ''}`
                          : 'Ещё не синхронизировался'}
                    </div>
                  </div>
                  <button
                    onClick={() => setPromptSourceEnabled(s.id, !s.enabled)}
                    className="btn-press shrink-0 rounded-md px-2 py-1 text-[10.5px] font-medium transition-colors"
                    style={{
                      background: s.enabled ? 'color-mix(in srgb, var(--accent-primary) 16%, transparent)' : 'var(--bg-active)',
                      color: s.enabled ? 'var(--accent-primary)' : 'var(--text-muted)',
                    }}
                    title={s.enabled ? 'Отключить автосинк этого источника' : 'Включить автосинк'}
                  >
                    {s.enabled ? 'Вкл' : 'Выкл'}
                  </button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => runSync(s)}
                    disabled={!s.enabled || syncingId === s.id || syncingAll}
                  >
                    <RefreshCw size={12} className={syncingId === s.id ? 'animate-spin' : undefined} />
                    Синхронизировать
                  </Button>
                  <button
                    onClick={() => {
                      if (confirm(`Удалить источник «${s.name}»? Промты из него в базе останутся.`)) {
                        deletePromptSource(s.id);
                        pushToast({ type: 'info', message: 'Источник удалён (промты в папке сохранены)' });
                      }
                    }}
                    className="shrink-0 rounded p-1 transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    title="Удалить источник"
                    aria-label={`Удалить источник ${s.name}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default SourcesModal;
