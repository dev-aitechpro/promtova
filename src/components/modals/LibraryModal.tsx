import { useMemo, useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { usePromtovaStore, useUIStore } from '../../store/usePromtovaStore';
import { copyToClipboard } from '../../utils/copy';
import { openExternal } from '../../utils/openExternal';
import {
  fetchGithubReadme,
  githubReadmeCandidates,
  normalizeResourceCommand,
  parseSlashCommands,
} from '../../utils/resourceCommands';
import type { ResourceCommand, ResourceKind } from '../../shared/types';
import {
  Link2, Sparkles, Puzzle, Layers, Folder, ExternalLink, Copy, Trash2, Plus,
  ChevronDown, ChevronRight, Search, X, Globe, Wand2, Package, Pencil, Languages, Check,
} from 'lucide-react';

// =============== «Склад полезностей» ===============
// Склад проектов/ссылок/скиллов: кликабельные карточки + slash-команды агента
// с быстрым копированием. Команды достаются парсером из README/текста
// (parseSlashCommands) или добавляются вручную — с описанием, что значит каждая.

const KIND_LABELS: Record<ResourceKind, string> = {
  link: 'Ссылка',
  skill: 'Скилл',
  plugin: 'Плагин',
  extension: 'Расширение',
  project: 'Проект',
};

const KIND_ICONS: Record<ResourceKind, React.ReactNode> = {
  link: <Link2 size={12} />,
  skill: <Sparkles size={12} />,
  plugin: <Puzzle size={12} />,
  extension: <Layers size={12} />,
  project: <Folder size={12} />,
};

const inputStyle: React.CSSProperties = {
  background: 'var(--bg-panel)',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-primary)',
};
const inputCls = 'w-full rounded-lg px-2.5 py-1.5 text-[12.5px] outline-none';
const labelCls = 'mb-1 block text-[10.5px] font-semibold uppercase tracking-wider';

const domainOf = (url: string): string => {
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname;
  } catch {
    return url.slice(0, 40);
  }
};

const LibraryModal = () => {
  const { libraryOpen, closeLibrary, pushToast } = useUIStore();
  const { resources, addResource, deleteResource, updateResource, updateResourceCommand, addResourceCommand, removeResourceCommand } =
    usePromtovaStore();
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | ResourceKind>('all');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  // Редактирование одной команды на месте (команда + описание/перевод)
  const [editing, setEditing] = useState<{ resourceId: string; index: number } | null>(null);
  const [editCmd, setEditCmd] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [addTarget, setAddTarget] = useState<string | null>(null);
  const [newCmd, setNewCmd] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [showForm, setShowForm] = useState(false);

  // --- состояние формы добавления ---
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [kind, setKind] = useState<ResourceKind>('skill');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [pasteText, setPasteText] = useState('');
  const [draftCommands, setDraftCommands] = useState<ResourceCommand[]>([]);
  const [manualCmd, setManualCmd] = useState('');
  const [manualDesc, setManualDesc] = useState('');
  const [fetching, setFetching] = useState(false);
  // null = создание новой карточки; id = редактирование существующей (все поля)
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (kindFilter !== 'all' && r.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.url.toLowerCase().includes(q) ||
        (r.category || '').toLowerCase().includes(q) ||
        r.commands.some((c) => c.command.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
      );
    });
  }, [resources, query, kindFilter]);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setUrl('');
    setKind('skill');
    setDescription('');
    setCategory('');
    setPasteText('');
    setDraftCommands([]);
    setManualCmd('');
    setManualDesc('');
  };

  const mergeCommands = (incoming: ResourceCommand[]): number => {
    let added = 0;
    setDraftCommands((prev) => {
      const map = new Map(prev.map((c) => [c.command.toLowerCase(), c]));
      for (const c of incoming) {
        const key = c.command.toLowerCase();
        const existing = map.get(key);
        if (!existing) {
          map.set(key, c);
          added++;
        } else if (!existing.description && c.description) {
          existing.description = c.description;
        }
      }
      return [...map.values()];
    });
    return added;
  };

  const parsePaste = () => {
    if (!pasteText.trim()) {
      pushToast({ type: 'warning', message: 'Вставьте текст README или документации' });
      return;
    }
    const found = parseSlashCommands(pasteText);
    if (!found.length) {
      pushToast({ type: 'info', message: 'Slash-команды не найдены — проверьте текст или добавьте вручную' });
      return;
    }
    mergeCommands(found);
    pushToast({ type: 'success', message: `Найдено команд: ${found.length}` });
  };

  const fetchFromGithub = async () => {
    if (!githubReadmeCandidates(url).length) {
      pushToast({ type: 'warning', message: 'Вставьте ссылку вида github.com/owner/repo' });
      return;
    }
    setFetching(true);
    try {
      const text = await fetchGithubReadme(url);
      setPasteText(text.slice(0, 200000));
      const found = parseSlashCommands(text);
      mergeCommands(found);
      pushToast(
        found.length
          ? { type: 'success', message: `README загружен, найдено команд: ${found.length}` }
          : { type: 'info', message: 'README загружен, но slash-команды в нём не нашлись' },
      );
      if (!name.trim()) {
        const m = url.trim().match(/github\.com\/[^/\s]+\/([^/\s]+?)(?:\.git)?(?:[\s/?#]|$)/i);
        if (m) setName(m[1]);
      }
    } catch {
      pushToast({ type: 'error', message: 'Не удалось загрузить README (сеть или ссылка)' });
    } finally {
      setFetching(false);
    }
  };

  const addManual = () => {
    const command = normalizeResourceCommand(manualCmd);
    if (!command) {
      pushToast({ type: 'warning', message: 'Команда должна выглядеть как /name' });
      return;
    }
    mergeCommands([{ command, description: manualDesc.trim() }]);
    setManualCmd('');
    setManualDesc('');
  };

  /** Открывает форму редактирования существующей карточки (все поля + её команды в черновик). */
  const openEdit = (r: (typeof resources)[number]) => {
    setEditingId(r.id);
    setName(r.name);
    setUrl(r.url);
    setKind(r.kind);
    setDescription(r.description);
    setCategory(r.category || '');
    setDraftCommands(r.commands.map((c) => ({ ...c })));
    setPasteText('');
    setManualCmd('');
    setManualDesc('');
    setShowForm(true);
  };

  const save = () => {
    if (!name.trim()) return;
    if (editingId) {
      const ok = updateResource(editingId, {
        name: name.trim(),
        url: url.trim(),
        kind,
        description: description.trim(),
        category: category.trim() || undefined,
        commands: draftCommands,
      });
      if (!ok) {
        pushToast({ type: 'error', message: 'Не удалось сохранить: нужно название' });
        return;
      }
      pushToast({ type: 'success', message: `«${name.trim()}» обновлён` });
    } else {
      addResource({
        name: name.trim(),
        url: url.trim(),
        kind,
        description: description.trim(),
        category: category.trim() || undefined,
        commands: draftCommands,
      });
      pushToast({ type: 'success', message: `«${name.trim()}» добавлен на Склад` });
    }
    resetForm();
    setShowForm(false);
  };

  const copyCommand = async (command: string) => {
    const ok = await copyToClipboard(command);
    if (ok) {
      setCopiedCmd(command);
      window.setTimeout(() => setCopiedCmd((cur) => (cur === command ? null : cur)), 1600);
    }
    pushToast(
      ok
        ? { type: 'success', message: `Команда ${command} скопирована` }
        : { type: 'error', message: 'Не удалось скопировать команду' },
    );
  };

  /** Открывает Google Translate с текстом описания (EN→RU): перевёл там → вставил в поле редактирования → сохранил. */
  const openTranslate = (text: string) => {
    if (!text.trim()) return;
    openExternal(
      `https://translate.google.com/?sl=auto&tl=ru&op=translate&text=${encodeURIComponent(text.slice(0, 1500))}`,
    );
  };

  const startEdit = (resourceId: string, index: number, c: ResourceCommand) => {
    setEditing({ resourceId, index });
    setEditCmd(c.command);
    setEditDesc(c.description);
  };

  const saveEdit = (resourceId: string) => {
    if (!editing) return;
    const ok = updateResourceCommand(resourceId, editing.index, {
      command: editCmd,
      description: editDesc.trim(),
    });
    if (!ok) {
      pushToast({ type: 'error', message: 'Команда должна быть вида /name и не повторять другие' });
      return;
    }
    setEditing(null);
    pushToast({ type: 'success', message: 'Команда сохранена' });
  };

  const openUrl = (rawUrl: string) => {
    if (!rawUrl) return;
    openExternal(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
  };

  return (
    <Modal open={libraryOpen} onClose={closeLibrary} title="Склад полезностей" width="780px">
      {!showForm ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex min-w-[180px] flex-1 items-center gap-2 rounded-lg border px-2.5 py-1.5"
              style={inputStyle}
            >
              <Search size={13} style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по складу (название, описание, команды…)"
                aria-label="Поиск по складу"
                className="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
            {(['all', 'link', 'skill', 'plugin', 'extension', 'project'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setKindFilter(k)}
                className="btn-press rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors"
                style={{
                  background: kindFilter === k ? 'var(--accent-primary)' : 'var(--bg-active)',
                  color: kindFilter === k ? '#fff' : 'var(--text-secondary)',
                }}
              >
                {k === 'all' ? 'Все' : KIND_LABELS[k]}
              </button>
            ))}
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowForm(true)}
            >
              <Plus size={13} /> Добавить
            </Button>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div
                className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}
              >
                <Package size={22} style={{ color: 'var(--accent-primary)' }} />
              </div>
              <p className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {resources.length === 0 ? 'Склад пуст' : 'Ничего не найдено'}
              </p>
              <p className="mt-1 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                Добавьте первый проект, ссылку или скилл — с его slash-командами
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((r) => {
                const isOpen = !!expanded[r.id];
                return (
                  <div
                    key={r.id}
                    className="rounded-xl border p-3"
                    style={{ background: 'var(--glass-elevated)', borderColor: 'var(--glass-border)' }}
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{ background: 'var(--accent-subtle)', color: 'var(--accent-primary)' }}
                      >
                        {KIND_ICONS[r.kind]} {KIND_LABELS[r.kind]}
                      </span>
                      {r.category && (
                        <span
                          className="mt-0.5 max-w-[170px] shrink-0 truncate rounded-full px-2 py-0.5 text-[10px]"
                          style={{ background: 'var(--bg-active)', color: 'var(--text-muted)' }}
                          title={`Категория: ${r.category}`}
                        >
                          {r.category}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        {r.url ? (
                          <button
                            onClick={() => openUrl(r.url)}
                            className="inline-flex max-w-full items-center gap-1 text-left text-[13.5px] font-semibold transition-colors hover:underline"
                            style={{ color: 'var(--text-primary)' }}
                            title={r.url}
                          >
                            <span className="truncate">{r.name}</span>
                            <ExternalLink size={12} className="shrink-0" style={{ color: 'var(--accent-primary)' }} />
                          </button>
                        ) : (
                          <span className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {r.name}
                          </span>
                        )}
                        <div className="truncate font-mono text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                          {r.url ? domainOf(r.url) : 'без ссылки'}
                        </div>
                      </div>
                      <button
                        onClick={() => setExpanded((e) => ({ ...e, [r.id]: !e[r.id] }))}
                        className="btn-press inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-medium transition-colors"
                        style={{ background: 'var(--bg-active)', color: 'var(--accent-primary)' }}
                        title={isOpen ? 'Свернуть команды' : 'Показать slash-команды'}
                      >
                        {r.commands.length > 0 ? `${r.commands.length} ком.` : 'Команды'}
                        {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                      </button>
                      <button
                        onClick={() => openEdit(r)}
                        className="btn-press shrink-0 rounded p-1 transition-colors"
                        style={{ color: 'var(--text-secondary)' }}
                        title="Редактировать название, ссылку, тип, описание и команды"
                        aria-label={`Редактировать карточку ${r.name}`}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Удалить «${r.name}» со Склада?`)) {
                            deleteResource(r.id);
                            pushToast({ type: 'info', message: 'Удалено со Склада' });
                          }
                        }}
                        className="shrink-0 rounded p-1 transition-colors"
                        style={{ color: 'var(--text-muted)' }}
                        title="Удалить со Склада"
                        aria-label={`Удалить ${r.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    {r.description && (
                      <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {r.description}
                      </p>
                    )}
                    {isOpen && (
                      <div className="mt-2 space-y-1 border-t pt-2" style={{ borderColor: 'var(--glass-border)' }}>
                        {r.commands.map((c, i) =>
                          editing?.resourceId === r.id && editing.index === i ? (
                            <div
                              key={`${c.command}-${i}`}
                              className="space-y-1.5 rounded-lg border p-2"
                              style={{ borderColor: 'var(--accent-primary)', background: 'var(--bg-panel)' }}
                            >
                              <div className="flex flex-wrap items-start gap-1.5">
                                <input
                                  className="w-36 shrink-0 rounded-md px-2 py-1 font-mono text-[11.5px] font-semibold outline-none"
                                  style={inputStyle}
                                  value={editCmd}
                                  onChange={(e) => setEditCmd(e.target.value)}
                                  aria-label="Команда"
                                  placeholder="/команда"
                                />
                                <textarea
                                  className="min-w-[180px] flex-1 resize-y rounded-md px-2 py-1 text-[11.5px] outline-none"
                                  style={inputStyle}
                                  value={editDesc}
                                  onChange={(e) => setEditDesc(e.target.value)}
                                  rows={2}
                                  aria-label="Описание команды"
                                  placeholder="Описание по-русски (или EN, если ещё не перевели)…"
                                />
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Button variant="primary" size="sm" onClick={() => saveEdit(r.id)}>
                                  Сохранить
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => setEditing(null)}>
                                  Отмена
                                </Button>
                                {editDesc.trim() && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openTranslate(editDesc)}
                                    title="Открыть это описание в Google Translate: переведите, скопируйте и вставьте сюда"
                                  >
                                    <Languages size={12} /> Перевести
                                  </Button>
                                )}
                                <span className="ml-auto text-[10px]" style={{ color: 'var(--text-muted)' }}>
                                  Переведите в переводчике → вставьте сюда → «Сохранить»
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div key={`${c.command}-${i}`} className="flex items-start gap-1.5">
                              <button
                                onClick={() => copyCommand(c.command)}
                                className="btn-press shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11.5px] font-semibold"
                                style={{ background: 'var(--accent-subtle)', color: 'var(--accent-primary)' }}
                                title={`Скопировать ${c.command}`}
                              >
                                {c.command}
                              </button>
                              <span
                                className="min-w-0 flex-1 break-words pt-0.5 text-[11.5px] leading-snug"
                                style={{ color: c.description ? 'var(--text-secondary)' : 'var(--text-muted)', fontStyle: c.description ? undefined : 'italic' }}
                              >
                                {c.description || 'без описания — добавьте через карандаш рядом'}
                              </span>
                              {c.description && (
                                <button
                                  onClick={() => openTranslate(c.description)}
                                  className="btn-press shrink-0 rounded p-1 transition-colors"
                                  style={{ color: 'var(--text-secondary)' }}
                                  title="Открыть описание в Google Translate (EN→RU)"
                                  aria-label={`Перевести описание команды ${c.command}`}
                                >
                                  <Languages size={12} />
                                </button>
                              )}
                              <button
                                onClick={() => startEdit(r.id, i, c)}
                                className="btn-press shrink-0 rounded p-1 transition-colors"
                                style={{ color: 'var(--text-secondary)' }}
                                title="Редактировать команду и описание (например, вставить перевод)"
                                aria-label={`Редактировать команду ${c.command}`}
                              >
                                <Pencil size={12} />
                              </button>
                              <button
                                onClick={() => {
                                  removeResourceCommand(r.id, i);
                                  pushToast({ type: 'info', message: `Команда ${c.command} удалена` });
                                }}
                                className="btn-press shrink-0 rounded p-1 transition-colors"
                                style={{ color: 'var(--text-muted)' }}
                                title="Удалить команду"
                                aria-label={`Удалить команду ${c.command}`}
                              >
                                <X size={12} />
                              </button>
                              {copiedCmd === c.command ? (
                                <span className="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[10.5px] font-medium" style={{ color: 'var(--status-success)' }}>
                                  <Check size={12} /> Скопировано
                                </span>
                              ) : (
                                <button
                                  onClick={() => copyCommand(c.command)}
                                  className="btn-press inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-medium transition-colors"
                                  style={{
                                    color: 'var(--accent-primary)',
                                    border: '1px solid color-mix(in srgb, var(--accent-primary) 45%, transparent)',
                                    background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                                  }}
                                  title={`Скопировать ${c.command}`}
                                >
                                  <Copy size={11} /> Копировать
                                </button>
                              )}
                            </div>
                          ),
                        )}
                        {addTarget === r.id ? (
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <input
                              className="w-36 shrink-0 rounded-md px-2 py-1 font-mono text-[11.5px] outline-none"
                              style={inputStyle}
                              value={newCmd}
                              onChange={(e) => setNewCmd(e.target.value)}
                              placeholder="/команда"
                              aria-label="Новая команда"
                            />
                            <input
                              className="min-w-[160px] flex-1 rounded-md px-2 py-1 text-[11.5px] outline-none"
                              style={inputStyle}
                              value={newDesc}
                              onChange={(e) => setNewDesc(e.target.value)}
                              placeholder="Что она значит…"
                              aria-label="Описание новой команды"
                              onKeyDown={(e) => {
                                if (e.key !== 'Enter') return;
                                if (addResourceCommand(r.id, { command: newCmd, description: newDesc })) {
                                  setNewCmd('');
                                  setNewDesc('');
                                  pushToast({ type: 'success', message: 'Команда добавлена' });
                                } else {
                                  pushToast({ type: 'error', message: 'Команда должна быть вида /name' });
                                }
                              }}
                            />
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => {
                                if (addResourceCommand(r.id, { command: newCmd, description: newDesc })) {
                                  setNewCmd('');
                                  setNewDesc('');
                                  pushToast({ type: 'success', message: 'Команда добавлена' });
                                } else {
                                  pushToast({ type: 'error', message: 'Команда должна быть вида /name' });
                                }
                              }}
                            >
                              Добавить
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => { setAddTarget(null); setNewCmd(''); setNewDesc(''); }}>
                              Отмена
                            </Button>
                          </div>
                        ) : (
                          <button
                            onClick={() => { setAddTarget(r.id); setNewCmd(''); setNewDesc(''); }}
                            className="btn-press inline-flex items-center gap-1 pt-0.5 text-[11px] font-medium transition-colors"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            <Plus size={11} /> Добавить команду
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {editingId && (
            <p className="text-[11.5px] font-medium" style={{ color: 'var(--accent-primary)' }}>
              Редактирование карточки — название, ссылка, тип, описание и команды доступны для изменения.
            </p>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls} style={{ color: 'var(--text-secondary)' }} htmlFor="res-name">Название *</label>
              <input id="res-name" className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Например, Impeccable" />
            </div>
            <div>
              <label className={labelCls} style={{ color: 'var(--text-secondary)' }} htmlFor="res-kind">Тип</label>
              <select id="res-kind" className={inputCls} style={inputStyle} value={kind} onChange={(e) => setKind(e.target.value as ResourceKind)}>
                {(Object.keys(KIND_LABELS) as ResourceKind[]).map((k) => (
                  <option key={k} value={k}>{KIND_LABELS[k]}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={labelCls} style={{ color: 'var(--text-secondary)' }} htmlFor="res-url">Ссылка</label>
            <input id="res-url" className={inputCls} style={inputStyle} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://github.com/owner/repo" />
          </div>
          <div>
            <label className={labelCls} style={{ color: 'var(--text-secondary)' }} htmlFor="res-desc">Что это (описание)</label>
            <textarea id="res-desc" className={`${inputCls} resize-y`} style={inputStyle} value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="Пара слов, зачем это нужно…" />
          </div>
          <div>
            <label className={labelCls} style={{ color: 'var(--text-secondary)' }} htmlFor="res-category">Категория (раздел каталога)</label>
            <input id="res-category" className={inputCls} style={inputStyle} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Например, Дизайн сайтов и интерфейсов" />
          </div>

          <div className="rounded-xl border p-3" style={{ borderColor: 'var(--glass-border)', background: 'var(--glass-chrome)' }}>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                <Wand2 size={12} style={{ color: 'var(--accent-primary)' }} />
                Slash-команды агента
              </span>
              <span className="ml-auto flex gap-1.5">
                <Button variant="secondary" size="sm" onClick={parsePaste}>
                  Найти в тексте
                </Button>
                <Button variant="secondary" size="sm" onClick={fetchFromGithub} disabled={fetching || !githubReadmeCandidates(url).length} title={githubReadmeCandidates(url).length ? 'Скачать README с GitHub и найти команды' : 'Нужна ссылка github.com/owner/repo'}>
                  <Globe size={12} /> {fetching ? 'Загружаю…' : 'Подтянуть с GitHub'}
                </Button>
              </span>
            </div>
            <textarea
              className={`${inputCls} resize-y font-mono text-[11px]`}
              style={inputStyle}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              rows={5}
              placeholder={'Вставьте README / документацию сюда — или нажмите «Подтянуть с GitHub» выше. Найдём /команды и их описания.'}
              aria-label="Текст README для поиска команд"
            />
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <input
                className="w-36 rounded-lg px-2 py-1 font-mono text-[11.5px] outline-none"
                style={inputStyle}
                value={manualCmd}
                onChange={(e) => setManualCmd(e.target.value)}
                placeholder="/команда"
                aria-label="Команда вручную"
              />
              <input
                className="min-w-[160px] flex-1 rounded-lg px-2 py-1 text-[11.5px] outline-none"
                style={inputStyle}
                value={manualDesc}
                onChange={(e) => setManualDesc(e.target.value)}
                placeholder="Что она значит…"
                aria-label="Описание команды вручную"
                onKeyDown={(e) => { if (e.key === 'Enter') addManual(); }}
              />
              <Button variant="ghost" size="sm" onClick={addManual}>
                <Plus size={12} /> Добавить вручную
              </Button>
            </div>
            {draftCommands.length > 0 && (
              <div className="mt-2 space-y-1 border-t pt-2" style={{ borderColor: 'var(--glass-border)' }}>
                <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                  Будет сохранено команд: {draftCommands.length}
                </div>
                {draftCommands.map((c, i) => (
                  <div key={`${c.command}-${i}`} className="flex items-center gap-2">
                    <code className="shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11.5px] font-semibold" style={{ background: 'var(--accent-subtle)', color: 'var(--accent-primary)' }}>
                      {c.command}
                    </code>
                    <span className="min-w-0 flex-1 truncate text-[11.5px]" style={{ color: 'var(--text-secondary)' }} title={c.description}>
                      {c.description || 'без описания'}
                    </span>
                    <button
                      onClick={() => setDraftCommands((prev) => prev.filter((_, j) => j !== i))}
                      className="shrink-0 rounded p-0.5 transition-colors"
                      style={{ color: 'var(--text-muted)' }}
                      title="Убрать из списка"
                      aria-label={`Убрать команду ${c.command}`}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Button variant="primary" size="md" onClick={save} disabled={!name.trim()}>
              <Package size={13} /> {editingId ? 'Сохранить изменения' : 'Сохранить на Склад'}
            </Button>
            <Button variant="ghost" size="md" onClick={() => { setShowForm(false); resetForm(); }}>
              Отмена
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default LibraryModal;
