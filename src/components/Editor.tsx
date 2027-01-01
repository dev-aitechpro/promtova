import { useState, useEffect, useRef, useMemo } from 'react';
import Button from './ui/Button';
import { IconButton } from './ui/Button';
import { usePromtovaStore, useUIStore } from '../store/usePromtovaStore';
import { useShallow } from 'zustand/react/shallow';
import { substituteVariables, extractVariables, renderMarkdown, formatRelative, countWords, countChars, getPromptText, adaptVariableValue } from '../utils/promtova';
import { copyToClipboard, promptTextForCopy } from '../utils/copy';
import { folderNameById, folderPath } from '../utils/folders';
import { PromptTitle } from './ui/PromptTitle';
import { Tag as TagIcon, Plus, Star, Eye, Pencil, Save, Copy, CopyPlus, Trash2, ChevronRight, X, Check, Sparkles, Hash, Keyboard, Folder, Zap, Palette, Layers, ArrowLeft, FileCode2, Type, FolderInput, History, RotateCcw, Eraser, ClipboardCopy, ClipboardPaste } from 'lucide-react';

// =============== Editor ===============
const Editor = () => {
  // Селекторы вместо подписки на весь стор: поиск/тосты/модалки больше не
  // перерисовывают редактор (а значит, не пересчитывают markdown-превью).
  const prompt = usePromtovaStore((s) => s.prompts.find((p) => p.id === s.selectedPromptId) ?? null);
  const {
    folders,
    tags,
    editorMode,
    setEditorMode,
    updatePrompt,
    markSaved,
    setDirty,
    duplicatePrompt,
    deletePrompt,
    toggleStar,
    incrementUsage,
    setVar,
    pruneVars,
    adaptVars,
    clearVars,
    movePromptToFolder,
    autosave,
    editorFontSize,
    addTagToPrompt,
    removeTagFromPrompt,
    isDirty,
    lastSavedAt,
    versions,
    saveVersion,
    restoreVersion,
    deleteVersion,
  } = usePromtovaStore(
    useShallow((s) => ({
      folders: s.folders,
      tags: s.tags,
      editorMode: s.editorMode,
      setEditorMode: s.setEditorMode,
      updatePrompt: s.updatePrompt,
      markSaved: s.markSaved,
      setDirty: s.setDirty,
      duplicatePrompt: s.duplicatePrompt,
      deletePrompt: s.deletePrompt,
      toggleStar: s.toggleStar,
      incrementUsage: s.incrementUsage,
      setVar: s.setVar,
      pruneVars: s.pruneVars,
      adaptVars: s.adaptVars,
      clearVars: s.clearVars,
      movePromptToFolder: s.movePromptToFolder,
      autosave: s.autosave,
      editorFontSize: s.editorFontSize,
      addTagToPrompt: s.addTagToPrompt,
      removeTagFromPrompt: s.removeTagFromPrompt,
      isDirty: s.isDirty,
      lastSavedAt: s.lastSavedAt,
      versions: s.versions,
      saveVersion: s.saveVersion,
      restoreVersion: s.restoreVersion,
      deleteVersion: s.deleteVersion,
    })),
  );
  const pushToast = useUIStore((s) => s.pushToast);
  const [tagInput, setTagInput] = useState('');
  const [tagFocused, setTagFocused] = useState(false);
  const saveTimerRef = useRef<number | null>(null);
  const promptVersions = useMemo(
    () =>
      (prompt ? versions.filter((v) => v.promptId === prompt.id) : []).sort(
        (a, b) => b.version - a.version,
      ),
    [versions, prompt],
  );

  // Полный текст, переменные и превью — мемоизированы и ДО условного return ниже
  // (хуки нельзя ставить после раннего возврата).
  const fullText = useMemo(() => (prompt ? getPromptText(prompt) : ''), [prompt]);
  const vars = useMemo(() => extractVariables(fullText), [fullText]);
  // Превью нужно только в view/split; в чистом edit-режиме не парсим markdown вовсе —
  // на больших промтах это десятки мс на открытие и каждую правку.
  const previewHtml = useMemo(
    () =>
      editorMode === 'edit'
        ? ''
        : renderMarkdown(substituteVariables(fullText, prompt?.vars ?? {})),
    [fullText, prompt, editorMode],
  );
  const wordStats = useMemo(
    () => ({ words: countWords(fullText), chars: countChars(fullText) }),
    [fullText],
  );

  const availableTags = useMemo(() => tags.filter((t) => !prompt?.tags.includes(t.name)), [tags, prompt?.tags]);
  const filteredTags = useMemo(() => {
    const q = tagInput.trim().toLowerCase();
    if (!q) return availableTags.slice(0, 12);
    return availableTags.filter((t) => t.name.toLowerCase().includes(q)).slice(0, 12);
  }, [availableTags, tagInput]);
  const showTagDropdown = tagFocused && filteredTags.length > 0;

  // Auto-save with debounce (отключаемая настройка — §8.3)
  useEffect(() => {
    if (!autosave || !isDirty || !prompt) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      markSaved();
    }, 500);
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [autosave, isDirty, prompt, markSaved]);

  // Ctrl+S / Ctrl+C / Ctrl+Shift+C / Ctrl+N / F2 обрабатываются глобально (см. useGlobalHotkeys, §8.1)

  if (!prompt) {
    return (
      <section className="glass-panel animate-fade-in flex h-full flex-1 flex-col items-center justify-center rounded-2xl">
        <div
          className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, var(--accent-subtle), var(--bg-elevated))',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Sparkles size={32} style={{ color: 'var(--accent-primary)' }} strokeWidth={2} />
        </div>
        <h3 className="text-[18px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          Добро пожаловать в Промтовую
        </h3>
        <p className="mt-2 max-w-sm text-center text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
          IDE для промт-инжиниринга. Выберите промпт слева или создайте новый, чтобы начать работу.
        </p>
        <div className="mt-5 flex items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              const s = usePromtovaStore.getState();
              const target =
                s.selectedFolderId === 'all' || s.selectedFolderId === 'starred'
                  ? 'Development'
                  : folderNameById(s.folders, s.selectedFolderId) ?? 'Development';
              const id = s.createPrompt(target);
              s.selectPrompt(id);
            }}
          >
            <Plus size={14} /> Новый промпт
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => useUIStore.getState().openShortcuts()}
          >
            <Keyboard size={13} /> Горячие клавиши
          </Button>
        </div>

        {/* Quick tips */}
        <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
          {[
            { icon: <Zap size={14} />, title: 'Переменные', desc: '{{имя}} подставляются при копировании' },
            { icon: <Hash size={14} />, title: 'Теги', desc: 'Организуйте и фильтруйте базу' },
            { icon: <Palette size={14} />, title: 'Темы', desc: 'Тёмная, светлая и кастомные' },
          ].map((t, i) => (
            <div
              key={i}
              className="rounded-lg border p-3"
              style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="mb-1.5" style={{ color: 'var(--accent-primary)' }}>{t.icon}</div>
              <p className="text-[11.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>{t.title}</p>
              <p className="mt-0.5 text-[10.5px]" style={{ color: 'var(--text-muted)' }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const isTemplate = prompt.useTemplate === true;
  // vars/fullText/previewHtml computed above (hooks before early return)

  const handleContentChange = (newContent: string) => {
    updatePrompt(prompt.id, { content: newContent });
    setDirty(true);
  };

  const handleTitleChange = (newTitle: string) => {
    updatePrompt(prompt.id, { title: newTitle, path: `${prompt.folder}/${newTitle}` });
    setDirty(true);
  };

  /** Изменение блока шаблонного режима (§4.1). */
  const handleTemplateChange = (field: 'system' | 'context' | 'output', value: string) => {
    updatePrompt(
      prompt.id,
      field === 'system' ? { system: value } : field === 'context' ? { context: value } : { output: value },
    );
    setDirty(true);
  };

  /** Переключение «Обычный / Шаблонный» без потери текста (§4.1). */
  const handleToggleTemplate = (on: boolean) => {
    if (on) {
      updatePrompt(prompt.id, {
        useTemplate: true,
        system: prompt.system || prompt.content,
        context: prompt.context ?? '',
        output: prompt.output ?? '',
      });
    } else {
      updatePrompt(prompt.id, { useTemplate: false, content: getPromptText(prompt) });
    }
    setDirty(true);
  };

  const handleCopy = async (withVars: boolean) => {
    const ok = await copyToClipboard(promptTextForCopy(prompt, withVars));
    if (ok) {
      incrementUsage(prompt.id);
      pushToast({
        type: 'success',
        message: withVars
          ? 'Скопировано с подстановкой переменных'
          : 'Скопировано: чистый шаблон с {{переменными}}',
      });
    } else {
      pushToast({ type: 'error', message: 'Не удалось скопировать' });
    }
  };

  const handleCopyTitle = async () => {
    const ok = await copyToClipboard(prompt.title);
    pushToast({ type: ok ? 'success' : 'error', message: ok ? 'Название скопировано' : 'Не удалось скопировать' });
  };

  const handleSave = () => {
    markSaved();
    pushToast({ type: 'success', message: 'Сохранено' });
  };

  const handleDelete = () => {
    if (confirm(`Удалить "${prompt.title}"?`)) {
      deletePrompt(prompt.id);
      pushToast({ type: 'warning', message: 'Промпт удалён' });
    }
  };

  // previewHtml computed above (memoized, §4.1)
  const previewEl = (extraClass = '') => (
    <div
      className={`md-body min-w-0 max-w-full ${extraClass}`}
      style={{ color: 'var(--editor-text)' }}
      dangerouslySetInnerHTML={{ __html: previewHtml }}
    />
  );

  return (
    <section className="glass-panel animate-fade-in flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl">
      {/* Editor Header */}
      <header
        className="glass-chrome flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-6 py-3.5"
        style={{
          borderColor: 'var(--glass-border)',
          backgroundImage:
            'linear-gradient(90deg, color-mix(in srgb, var(--accent-primary) 14%, transparent), transparent 55%)',
        }}
      >
        <div className="flex min-w-0 flex-1 flex-col">
          {editorMode === 'edit' ? (
            <input
              type="text"
              value={prompt.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="bg-transparent text-[17px] font-semibold outline-none"
              style={{ color: 'var(--text-primary)' }}
              placeholder="Название промпта"
            />
          ) : (
            <PromptTitle
              title={prompt.title}
              maxLines={2}
              className="text-[17px] font-semibold"
              style={{ color: 'var(--text-primary)' }}
            />
          )}
          <div className="mt-1.5 flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <Folder size={11} />
            <span>{prompt.folder}</span>
            <ChevronRight size={10} />
            <PromptTitle title={prompt.title} maxLines={1} className="text-[11px]" />
            <span className="mx-1 h-3 w-px" style={{ background: 'var(--border-subtle)' }} />
            <FolderInput size={11} />
            <select
              value={prompt.folder}
              onChange={(e) => {
                movePromptToFolder(prompt.id, e.target.value);
                pushToast({ type: 'success', message: `Перемещён в «${e.target.value}»` });
                setDirty(true);
              }}
              aria-label="Переместить в папку"
              title="Переместить в папку"
              className="max-w-[160px] rounded border px-1.5 py-0.5 text-[11px] outline-none"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', borderColor: 'var(--border-subtle)' }}
            >
              {folders.map((f) => (
                <option key={f.id} value={f.name}>{folderPath(folders, f.id)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <IconButton
            title={prompt.starred ? 'Убрать из избранного' : 'В избранное'}
            active={prompt.starred}
            onClick={() => toggleStar(prompt.id)}
          >
            <Star size={15} fill={prompt.starred ? 'currentColor' : 'none'} />
          </IconButton>

          <div
            className="mx-1 h-5 w-px"
            style={{ background: 'var(--border-subtle)' }}
          />

          <div
            className="flex items-center gap-0.5 rounded-md p-0.5"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            <button
              onClick={() => setEditorMode('view')}
              className="flex items-center gap-1 rounded px-2 py-1 text-[11.5px] font-medium transition-colors"
              style={{
                background: editorMode === 'view' ? 'var(--bg-active)' : 'transparent',
                color: editorMode === 'view' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
              title="Только просмотр"
            >
              <Eye size={11} />
            </button>
            <button
              onClick={() => setEditorMode('split')}
              className="flex items-center gap-1 rounded px-2 py-1 text-[11.5px] font-medium transition-colors"
              style={{
                background: editorMode === 'split' ? 'var(--bg-active)' : 'transparent',
                color: editorMode === 'split' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
              title="Разделённый вид"
            >
              <Layers size={11} />
            </button>
            <button
              onClick={() => setEditorMode('edit')}
              className="flex items-center gap-1 rounded px-2 py-1 text-[11.5px] font-medium transition-colors"
              style={{
                background: editorMode === 'edit' ? 'var(--bg-active)' : 'transparent',
                color: editorMode === 'edit' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
              title="Только редактирование"
            >
              <Pencil size={11} />
            </button>
          </div>

          {/* Режим промпта: обычный / шаблонный (§4.1) */}
          <div
            role="group"
            aria-label="Режим промпта"
            className="flex items-center gap-0.5 rounded-md p-0.5"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            <button
              onClick={() => handleToggleTemplate(false)}
              aria-pressed={!isTemplate}
              className="rounded px-2 py-1 text-[11.5px] font-medium transition-colors"
              style={{
                background: !isTemplate ? 'var(--bg-active)' : 'transparent',
                color: !isTemplate ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
              title="Обычный промпт"
            >
              Обычный
            </button>
            <button
              onClick={() => handleToggleTemplate(true)}
              aria-pressed={isTemplate}
              className="flex items-center gap-1 rounded px-2 py-1 text-[11.5px] font-medium transition-colors"
              style={{
                background: isTemplate ? 'var(--bg-active)' : 'transparent',
                color: isTemplate ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
              title="Шаблонный промпт: System / Context / Output"
            >
              <FileCode2 size={11} /> Шаблонный
            </button>
          </div>

          <div className="mx-1 h-5 w-px" style={{ background: 'var(--border-subtle)' }} />

          <IconButton title="Копировать название" onClick={handleCopyTitle}>
            <Type size={14} />
          </IconButton>
          <Button variant="secondary" size="sm" onClick={() => { duplicatePrompt(prompt.id); pushToast({ type: 'info', message: 'Создана копия' }); }}>
            <CopyPlus size={13} /> Копия
          </Button>
          <Button variant="secondary" size="sm" onClick={handleSave}>
            <Save size={13} /> Сохранить
          </Button>
          <Button variant="secondary" size="sm" onClick={() => handleCopy(true)} title="Ctrl+Shift+C — подставить значения переменных">
            <Zap size={13} /> С данными
          </Button>
          <Button variant="primary" size="sm" onClick={() => handleCopy(false)} title="Ctrl+C — скопировать как есть">
            <Copy size={13} /> Копировать
          </Button>
          <IconButton title="Удалить" onClick={handleDelete}>
            <Trash2 size={14} />
          </IconButton>
        </div>
      </header>

      {/* Tags row — с выбором существующих тегов без ручного ввода */}
      <div
        className="flex flex-wrap items-center gap-1.5 border-b px-6 py-2.5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <TagIcon size={12} style={{ color: 'var(--text-muted)' }} />
        {prompt.tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-mono"
            style={{
              background: 'var(--accent-subtle)',
              color: 'var(--accent-primary)',
              border: '1px solid rgba(255,107,53,0.25)',
            }}
          >
            #{t}
            <button
              onClick={() => removeTagFromPrompt(prompt.id, t)}
              className="ml-0.5 rounded-sm hover:bg-white/10"
            >
              <X size={10} />
            </button>
          </span>
        ))}
        <div className="relative">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onFocus={() => setTagFocused(true)}
            onBlur={() => setTimeout(() => setTagFocused(false), 150)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && tagInput.trim()) {
                addTagToPrompt(prompt.id, tagInput);
                setTagInput('');
              }
              if (e.key === 'Escape') setTagFocused(false);
            }}
            placeholder="Добавить тег..."
            className="rounded-md px-2 py-0.5 text-[11px] outline-none"
            style={{
              background: 'transparent',
              color: 'var(--text-primary)',
              border: '1px dashed var(--border-primary)',
              minWidth: '110px',
            }}
          />
          {showTagDropdown && (
            <div
              className="absolute left-0 top-full z-20 mt-1 max-h-40 w-48 overflow-y-auto rounded-md border p-1 shadow-lg"
              style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-primary)', boxShadow: 'var(--shadow-md)' }}
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="mb-1 px-1 text-[9px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {tagInput.trim() ? 'Найдено' : 'Существующие теги'} · клик чтобы добавить
              </div>
              {filteredTags.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    addTagToPrompt(prompt.id, t.name);
                    setTagInput('');
                    setTagFocused(false);
                  }}
                  className="flex w-full items-center justify-between rounded px-2 py-1 text-left text-[11px] transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                >
                  <span>#{t.name}</span>
                  <span className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>{t.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {availableTags.length > 0 && !tagFocused && !tagInput && (
          <span className="hidden items-center gap-1 sm:inline-flex">
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>·</span>
            {availableTags.slice(0, 6).map((t) => (
              <button
                key={t.id}
                onClick={() => addTagToPrompt(prompt.id, t.name)}
                className="rounded px-1.5 py-0.5 text-[10px] font-mono transition-colors"
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
                title={`Добавить #${t.name}`}
              >
                +#{t.name}
              </button>
            ))}
          </span>
        )}
      </div>

      {/* Variables panel */}
      {vars.length > 0 && (
        <div
          className="glass-chrome border-b px-6 py-3"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <Zap size={12} style={{ color: 'var(--accent-primary)' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Переменные ({vars.length})
            </span>
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              · вставьте свои данные, адаптируйте и копируйте ниже
            </span>
            <span className="ml-auto flex items-center gap-1">
              <button
                onClick={() => {
                  const changed = adaptVars(prompt.id);
                  pushToast(
                    changed > 0
                      ? { type: 'success', message: `Адаптировано значений: ${changed}` }
                      : { type: 'info', message: 'Введённые данные уже в порядке' },
                  );
                }}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-medium transition-colors"
                style={{
                  color: 'var(--accent-primary)',
                  border: '1px solid color-mix(in srgb, var(--accent-primary) 45%, transparent)',
                  background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                }}
                title="Обрезать пробелы и кавычки, починить ссылки без https://, убрать мусорные символы"
              >
                <Sparkles size={11} /> Адаптировать данные
              </button>
              <button
                onClick={() => {
                  const filled = vars.filter((v) => prompt.vars[v]).length;
                  if (filled === 0) return;
                  if (!confirm(`Очистить значения всех переменных (${filled})?`)) return;
                  clearVars(prompt.id);
                  pushToast({ type: 'info', message: 'Введённые данные очищены' });
                }}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-medium transition-colors"
                style={{ color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}
                title="Удалить все введённые значения переменных"
              >
                <Eraser size={11} /> Очистить данные
              </button>
              <button
                onClick={() => {
                  pruneVars(prompt.id);
                  pushToast({ type: 'info', message: 'Неиспользуемые значения удалены' });
                }}
                className="rounded-md px-2 py-1 text-[10.5px] transition-colors"
                style={{ color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
                title="Удалить значения переменных, которых нет в тексте (§4.2)"
              >
                Очистить лишние
              </button>
            </span>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-2">
            {vars.map((v) => {
              const defined = prompt.vars[v] !== undefined && prompt.vars[v] !== '';
              return (
                <div
                  key={v}
                  className="flex min-w-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: defined ? 'var(--border-subtle)' : 'rgba(229, 107, 111, 0.35)',
                  }}
                >
                  <span
                    className="min-w-0 break-all font-mono text-[11px] font-medium"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {`{{${v}}}`}
                  </span>
                  <ArrowLeft size={10} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    value={prompt.vars[v] || ''}
                    onChange={(e) => setVar(prompt.id, v, e.target.value)}
                    placeholder="значение…"
                    className="min-w-0 flex-1 bg-transparent text-[11.5px] outline-none"
                    style={{ color: 'var(--text-primary)' }}
                  />
                  {defined && (
                    <button
                      onClick={() => setVar(prompt.id, v, adaptVariableValue(prompt.vars[v] || ''))}
                      className="btn-press shrink-0 rounded p-1 transition-colors"
                      style={{ color: 'var(--accent-primary)' }}
                      title="Адаптировать это значение (обрезать кавычки/пробелы, починить ссылку)"
                      aria-label={`Адаптировать значение ${v}`}
                    >
                      <Sparkles size={11} />
                    </button>
                  )}
                  {!defined && (
                    <span
                      className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-mono"
                      style={{ background: 'rgba(229, 107, 111, 0.15)', color: 'var(--status-error)' }}
                    >
                      не заполнено
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleCopy(true)}
              title="Скопировать промт с подставленными значениями переменных (Ctrl+Shift+C)"
            >
              <ClipboardPaste size={12} /> Копировать с данными
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleCopy(false)}
              title="Скопировать чистый шаблон: переменные останутся как {{имя}} (Ctrl+C)"
            >
              <ClipboardCopy size={12} /> Копировать шаблон
            </Button>
            <span className="ml-auto text-[10px]" style={{ color: 'var(--text-muted)' }}>
              Заполнено: {vars.filter((v) => prompt.vars[v]).length} из {vars.length}
            </span>
          </div>
        </div>
      )}

      {/* История версий: авто-снапшот при первой правке + ручное сохранение */}
      <div
        className="glass-chrome border-b px-6 py-3"
        style={{ borderColor: 'var(--glass-border)' }}
      >
        <div className="flex items-center gap-1.5">
          <History size={12} style={{ color: 'var(--accent-primary)' }} />
          <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            История версий ({promptVersions.length})
          </span>
          <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
            · первая правка автоматически сохраняет предыдущее состояние
          </span>
          <button
            onClick={() => {
              const v = saveVersion(prompt.id);
              pushToast(
                v
                  ? { type: 'success', message: `Сохранена версия ${v.version}` }
                  : { type: 'info', message: 'Состояние уже сохранено как последняя версия' },
              );
            }}
            className="ml-auto rounded px-2 py-0.5 text-[10px] transition-colors"
            style={{ color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
            title="Сохранить текущий текст как версию"
          >
            Сохранить версию
          </button>
        </div>
        {promptVersions.length > 0 && (
          <div className="mt-2 max-h-36 space-y-1 overflow-y-auto pr-1">
            {promptVersions.map((v) => (
              <div
                key={v.id}
                className="flex items-center gap-2 rounded-md border px-2.5 py-1.5"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  v{v.version}
                </span>
                <span className="truncate text-[11px]" style={{ color: 'var(--text-primary)' }}>
                  {v.note || v.snapshot.title}
                </span>
                <span className="shrink-0 text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {formatRelative(v.createdAt)}
                </span>
                <span className="ml-auto flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => {
                      if (!confirm(`Восстановить версию ${v.version}? Текущее состояние будет сохранено как отдельная версия.`)) return;
                      if (restoreVersion(prompt.id, v.id)) {
                        setDirty(true);
                        pushToast({ type: 'success', message: `Восстановлена версия ${v.version}` });
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] transition-colors"
                    style={{ color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
                    title="Восстановить этот снимок"
                  >
                    <RotateCcw size={10} /> Восстановить
                  </button>
                  <button
                    onClick={() => {
                      deleteVersion(prompt.id, v.id);
                      pushToast({ type: 'info', message: `Версия ${v.version} удалена` });
                    }}
                    className="rounded px-1 py-0.5 transition-colors"
                    style={{ color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
                    title="Удалить версию"
                    aria-label={`Удалить версию ${v.version}`}
                  >
                    <Trash2 size={10} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editor body — min-w-0/min-h-0 не дают контенту растягивать весь layout */}
      <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
        {isTemplate ? (
          // Шаблонный режим: три логических блока (§4.1)
          <div className="min-w-0 flex-1 overflow-y-auto px-6 py-4">
            {editorMode === 'view' ? (
              previewEl('')
            ) : (
              <div className="space-y-4">
                {(
                  [
                    { key: 'system', label: 'System Prompt', hint: 'Инструкция для модели', value: prompt.system ?? '' },
                    { key: 'context', label: 'Context', hint: 'Контекст и данные', value: prompt.context ?? '' },
                    { key: 'output', label: 'Output format', hint: 'Требуемый формат вывода', value: prompt.output ?? '' },
                  ] as const
                ).map((f) => (
                  <div key={f.key}>
                    <div className="mb-1.5 flex items-baseline gap-2">
                      <label
                        htmlFor={`tpl-${f.key}`}
                        className="text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {f.label}
                      </label>
                      <span className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>{f.hint}</span>
                    </div>
                    <textarea
                      id={`tpl-${f.key}`}
                      value={f.value}
                      onChange={(e) => handleTemplateChange(f.key, e.target.value)}
                      spellCheck={false}
                      placeholder="Переменные вида {{имя}} поддерживаются"
                      className="editor-textarea min-w-0 w-full max-w-full resize-y rounded-md border px-3 py-2.5 outline-none"
                      style={{
                        background: 'color-mix(in srgb, var(--editor-bg) 56%, transparent)',
                        color: 'var(--editor-text)',
                        borderColor: 'var(--border-subtle)',
                        minHeight: '110px',
                        fontSize: editorFontSize,
                      }}
                    />
                  </div>
                ))}

                {editorMode === 'split' && (
                  <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      Превью · Markdown
                    </div>
                    {previewEl('')}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : editorMode === 'split' ? (
          <>
            <div className="min-w-0 flex-1 overflow-y-auto border-r" style={{ borderColor: 'var(--border-subtle)' }}>
              <textarea
                value={prompt.content}
                onChange={(e) => handleContentChange(e.target.value)}
                spellCheck={false}
                aria-label="Текст промпта"
                className="editor-textarea h-full w-full min-w-0 max-w-full resize-none px-6 py-5 outline-none"
                style={{
                  background: 'color-mix(in srgb, var(--editor-bg) 56%, transparent)',
                  color: 'var(--editor-text)',
                  minHeight: '100%',
                  fontSize: editorFontSize,
                }}
              />
            </div>
            <div className="min-w-0 flex-1 overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
              <div className="px-6 py-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Превью · Markdown
              </div>
              {previewEl('px-6 pb-5')}
            </div>
          </>
        ) : (
          <div className="min-w-0 flex-1 overflow-y-auto">
            {editorMode === 'edit' ? (
              <textarea
                value={prompt.content}
                onChange={(e) => handleContentChange(e.target.value)}
                spellCheck={false}
                aria-label="Текст промпта"
                className="editor-textarea h-full w-full min-w-0 max-w-full resize-none px-6 py-5 outline-none"
                style={{
                  background: 'color-mix(in srgb, var(--editor-bg) 56%, transparent)',
                  color: 'var(--editor-text)',
                  minHeight: '100%',
                  fontSize: editorFontSize,
                }}
              />
            ) : (
              previewEl('h-full px-6 py-5')
            )}
          </div>
        )}
      </div>

      {/* Editor footer */}
      <footer
        className="glass-chrome flex items-center justify-between border-t px-6 py-2 text-[10.5px]"
        style={{ borderColor: 'var(--glass-border)', color: 'var(--text-muted)' }}
      >
        <div className="flex items-center gap-4">
          <span>
            {wordStats.words} слов · {wordStats.chars} симв.
          </span>
          <span>·</span>
          <span>{vars.length} переменных</span>
          <span>·</span>
          <span>{prompt.usageCount} использований</span>
        </div>
        <div className="flex items-center gap-2">
          {isDirty ? (
            <span className="flex items-center gap-1.5">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full animate-pulse-dot"
                style={{ background: 'var(--status-warning)' }}
              />
              Не сохранено…
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Check size={11} style={{ color: 'var(--status-success)' }} />
              Сохранено · {lastSavedAt ? formatRelative(lastSavedAt) : ''}
            </span>
          )}
        </div>
      </footer>
    </section>
  );
};

export default Editor;
