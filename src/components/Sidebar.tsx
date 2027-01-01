import { useState, useEffect, useMemo, useRef, useDeferredValue, memo } from 'react';
import Button from './ui/Button';
import { IconButton } from './ui/Button';
import FolderContextMenu from './FolderContextMenu';
import { usePromtovaStore, useUIStore, useThemeStore } from '../store/usePromtovaStore';
import { useShallow } from 'zustand/react/shallow';
import { cn } from '../utils/cn';
import { readFileAsText } from '../utils/promtova';
import { parseImportFile } from '../utils/importExport';
import { isElectron, openTextFile } from '../utils/fileBridge';
import { folderNameById, getFolderIcon, getSiblings } from '../utils/folders';
import { FOCUS_SEARCH_EVENT } from '../hooks/useGlobalHotkeys';
import { fetchCommunityCatalog } from '../utils/communityCatalog';
import type { Folder } from '../shared/types';
import {
  Plus, Search, Star, Settings, Download, Upload, FileText, X, Sparkles, Hash,
  Keyboard, Folder as FolderIcon, ArrowUp, ArrowDown, ChevronRight, Send, CloudDownload, Package, Snowflake, Rss,
} from 'lucide-react';
import { openExternal } from '../utils/openExternal';
import { getAppVersion } from '../utils/appVersion';

type SidebarCounts = { all: number; starred: number; byFolder: Record<string, number> };

const computeCounts = (prompts: ReturnType<typeof usePromtovaStore.getState>['prompts']): SidebarCounts => {
  const byFolder: Record<string, number> = {};
  let starred = 0;
  for (let i = 0; i < prompts.length; i++) {
    const p = prompts[i];
    if (p.starred) starred++;
    byFolder[p.folder] = (byFolder[p.folder] || 0) + 1;
  }
  return { all: prompts.length, starred, byFolder };
};

const sameCounts = (a: SidebarCounts, b: SidebarCounts): boolean => {
  if (a.all !== b.all || a.starred !== b.starred) return false;
  const keys = Object.keys(a.byFolder);
  if (keys.length !== Object.keys(b.byFolder).length) return false;
  for (const k of keys) if (a.byFolder[k] !== b.byFolder[k]) return false;
  return true;
};

// =============== Sidebar ===============
// Обёртка следит только за промптами (для счётчиков) и откладывает их
// обновление на время печатания в редакторе: тяжёлая оболочка Sidebar
// (дерево папок, теги, футер) не перерисовывается на каждую букву.
const Sidebar = () => {
  const prompts = usePromtovaStore((s) => s.prompts);
  const deferredPrompts = useDeferredValue(prompts);
  const countsRef = useRef<SidebarCounts>({ all: 0, starred: 0, byFolder: {} });
  const counts = useMemo(() => {
    const next = computeCounts(deferredPrompts);
    if (sameCounts(countsRef.current, next)) return countsRef.current;
    countsRef.current = next;
    return next;
  }, [deferredPrompts]);
  return <SidebarShell counts={counts} />;
};

interface FolderRowProps {
  folder: Folder;
  depth: number;
  folders: Folder[];
  counts: SidebarCounts;
  selectedFolderId: string;
  expanded: Record<string, boolean>;
  setExpanded: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  dragId: string | null;
  dragOverId: string | null;
  setDragId: React.Dispatch<React.SetStateAction<string | null>>;
  setDragOverId: React.Dispatch<React.SetStateAction<string | null>>;
  setMenu: React.Dispatch<React.SetStateAction<{ id: string; x: number; y: number } | null>>;
  selectFolder: (id: string) => void;
  moveFolder: (id: string, parentId: string | null) => void;
  moveFolderUp: (id: string) => void;
  moveFolderDown: (id: string) => void;
  openDeleteFolder: (id: string) => void;
}

// ============ Дерево папок (§3, §7.1) — вне SidebarShell, чтобы не пересоздавать
// компонент (и не ремоунтить всё дерево) при каждом рендере оболочки ============
const FolderRow = ({
  folder,
  depth,
  folders,
  counts,
  selectedFolderId,
  expanded,
  setExpanded,
  dragId,
  dragOverId,
  setDragId,
  setDragOverId,
  setMenu,
  selectFolder,
  moveFolder,
  moveFolderUp,
  moveFolderDown,
  openDeleteFolder,
}: FolderRowProps) => {
  const Icon = getFolderIcon(folder);
  const children = getSiblings(folders, folder.id);
  const hasChildren = children.length > 0;
  const isOpen = expanded[folder.id] ?? true;
  const isActive = selectedFolderId === folder.id;
  const count = counts.byFolder[folder.name] || 0;

  return (
    <div>
      <div
        role="treeitem"
        aria-expanded={hasChildren ? isOpen : undefined}
        aria-selected={isActive}
        tabIndex={0}
        draggable
        onDragStart={(e) => {
          setDragId(folder.id);
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', folder.id);
        }}
        onDragEnd={() => {
          setDragId(null);
          setDragOverId(null);
        }}
        onDragOver={(e) => {
          if (!dragId || dragId === folder.id) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          setDragOverId(folder.id);
        }}
        onDragLeave={() => setDragOverId((cur) => (cur === folder.id ? null : cur))}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (dragId && dragId !== folder.id) {
            // moveFolder защищён от циклов (нельзя вложить папку в её потомка)
            moveFolder(dragId, folder.id);
          }
          setDragId(null);
          setDragOverId(null);
        }}
        className="group flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-[12.5px] transition-colors"
        style={{
          paddingLeft: 8 + depth * 12,
          background: isActive
            ? 'var(--accent-subtle)'
            : dragOverId === folder.id
              ? 'var(--bg-active)'
              : 'transparent',
          color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
          outline: dragOverId === folder.id ? '1px dashed var(--accent-primary)' : undefined,
          outlineOffset: '-2px',
        }}
        onClick={() => {
          selectFolder(folder.id);
          if (hasChildren) setExpanded((s) => ({ ...s, [folder.id]: !isOpen }));
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectFolder(folder.id);
          }
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          setMenu({ id: folder.id, x: e.clientX, y: e.clientY });
        }}
        onMouseEnter={(e) => {
          if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)';
        }}
        onMouseLeave={(e) => {
          if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent';
        }}
      >
        {hasChildren ? (
          <span
            className="flex shrink-0 items-center transition-transform"
            style={{ transform: isOpen ? 'rotate(90deg)' : 'none', color: 'var(--text-muted)' }}
          >
            <ChevronRight size={11} />
          </span>
        ) : (
          <span className="w-[11px] shrink-0" />
        )}
        <span style={{ color: folder.color || 'var(--text-muted)' }}>
          <Icon size={13} />
        </span>
        <span className="flex-1 truncate font-medium">{folder.name}</span>

        {/* счётчик */}
        {count > 0 && (
          <span
            className="rounded px-1.5 py-0 text-[10px] font-mono"
            style={{
              background: isActive ? 'rgba(255,107,53,0.15)' : 'var(--bg-elevated)',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
            }}
          >
            {count}
          </span>
        )}

        {/* действия: вверх / вниз / удалить (§3.2) */}
        <span className="ml-0.5 flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            className="rounded p-0.5"
            title="Переместить вверх"
            aria-label="Переместить вверх"
            onClick={(e) => {
              e.stopPropagation();
              moveFolderUp(folder.id);
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-active)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowUp size={11} />
          </button>
          <button
            className="rounded p-0.5"
            title="Переместить вниз"
            aria-label="Переместить вниз"
            onClick={(e) => {
              e.stopPropagation();
              moveFolderDown(folder.id);
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-active)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowDown size={11} />
          </button>
          <button
            className="rounded p-0.5"
            title="Удалить папку"
            aria-label="Удалить папку"
            onClick={(e) => {
              e.stopPropagation();
              openDeleteFolder(folder.id);
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-active)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={11} />
          </button>
        </span>
      </div>

      {isOpen &&
        children.map((c) => (
          <FolderRow
            key={c.id}
            folder={c}
            depth={depth + 1}
            folders={folders}
            counts={counts}
            selectedFolderId={selectedFolderId}
            expanded={expanded}
            setExpanded={setExpanded}
            dragId={dragId}
            dragOverId={dragOverId}
            setDragId={setDragId}
            setDragOverId={setDragOverId}
            setMenu={setMenu}
            selectFolder={selectFolder}
            moveFolder={moveFolder}
            moveFolderUp={moveFolderUp}
            moveFolderDown={moveFolderDown}
            openDeleteFolder={openDeleteFolder}
          />
        ))}
    </div>
  );
};

const SidebarShell = memo(function SidebarShell({ counts }: { counts: SidebarCounts }) {
  const {
    folders,
    resources,
    promptSources,
    selectedFolderId,
    searchQuery,
    tags,
    activeTagFilters,
    selectFolder,
    setSearchQuery,
    selectPrompt,
    moveFolderUp,
    moveFolderDown,
    moveFolder,
    toggleTagFilter,
  } = usePromtovaStore(
    useShallow((s) => ({
      folders: s.folders,
      resources: s.resources,
      promptSources: s.promptSources,
      selectedFolderId: s.selectedFolderId,
      searchQuery: s.searchQuery,
      tags: s.tags,
      activeTagFilters: s.activeTagFilters,
      selectFolder: s.selectFolder,
      setSearchQuery: s.setSearchQuery,
      selectPrompt: s.selectPrompt,
      moveFolderUp: s.moveFolderUp,
      moveFolderDown: s.moveFolderDown,
      moveFolder: s.moveFolder,
      toggleTagFilter: s.toggleTagFilter,
    })),
  );
  const { openSettings, openExport, openFolderModal, openShortcuts, openTagModal, openDeleteFolder, openMerge, openLibrary, openSources, pushToast } =
    useUIStore(
      useShallow((s) => ({
        openSettings: s.openSettings,
        openExport: s.openExport,
        openFolderModal: s.openFolderModal,
        openShortcuts: s.openShortcuts,
        openTagModal: s.openTagModal,
        openDeleteFolder: s.openDeleteFolder,
        openMerge: s.openMerge,
        openLibrary: s.openLibrary,
        openSources: s.openSources,
        pushToast: s.pushToast,
      })),
    );
  const nyfxEnabled = useThemeStore((s) => s.nyfxEnabled);
  const setNyFx = useThemeStore((s) => s.setNyFx);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [showAllTags, setShowAllTags] = useState(false);
  const [menu, setMenu] = useState<{ id: string; x: number; y: number } | null>(null);
  // Drag&drop папок по дереву (ЦЕЛЬ 2, §4.6)
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  // фокус на поиске по глобальному хоткею (§8.1)
  useEffect(() => {
    const onFocus = () => searchRef.current?.focus();
    window.addEventListener(FOCUS_SEARCH_EVENT, onFocus);
    return () => window.removeEventListener(FOCUS_SEARCH_EVENT, onFocus);
  }, []);


  /** Текущая папка как название (для создания промпта и импорта). */
  const currentFolderName = () => {
    if (selectedFolderId === 'all' || selectedFolderId === 'starred') return 'Development';
    return folderNameById(folders, selectedFolderId) ?? 'Development';
  };

  const handleNewPrompt = () => {
    const id = usePromtovaStore.getState().createPrompt(currentFolderName());
    selectPrompt(id);
  };

  /** Общий разбор импортируемого текста → диалог объединения баз (§5.1). */
  const importText = (text: string, titleHint: string) => {
    const parsed = parseImportFile(text, currentFolderName(), titleHint);
    if (parsed.prompts.length === 0) {
      pushToast({ type: 'error', message: parsed.errors[0] ?? 'Не удалось разобрать файл' });
      return;
    }
    openMerge(parsed);
  };

  // Веб-режим: скрытый <input type="file">
  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await readFileAsText(file);
      importText(text, file.name.replace(/\.(md|txt|prmt|json)$/i, ''));
    } catch {
      pushToast({ type: 'error', message: 'Ошибка чтения файла' });
    }
    e.target.value = '';
  };

  // Electron: нативный диалог открытия файла (§6)
  const handleImportClick = async () => {
    if (!isElectron()) {
      fileInputRef.current?.click();
      return;
    }
    try {
      const picked = await openTextFile();
      if (!picked) return; // пользователь отменил диалог
      importText(picked.text, picked.name.replace(/\.(md|txt|prmt|json)$/i, ''));
    } catch {
      pushToast({ type: 'error', message: 'Ошибка чтения файла' });
    }
  };

  /** Обновление базы промтов из репозитория: скачать → разобрать → открыть merge (выбор «загрузить/отказаться»). */
  const handleUpdateCatalog = async () => {
    const text = await fetchCommunityCatalog();
    if (!text) {
      pushToast({ type: 'error', message: 'Не удалось загрузить базу промтов' });
      return;
    }
    const parsed = parseImportFile(text, 'Development');
    if (parsed.prompts.length === 0) {
      pushToast({ type: 'error', message: 'В базе нет новых промтов' });
      return;
    }
    // MergeModal покажет количество и даст выбрать действия; наработки не удаляются.
    openMerge(parsed);
  };

  const rootFolders = getSiblings(folders, null);

  return (
    <aside
      className="glass-sidebar flex h-full w-[260px] shrink-0 flex-col overflow-hidden rounded-2xl"
      style={{
        backgroundImage:
          'linear-gradient(165deg, color-mix(in srgb, var(--accent-primary) 17%, transparent), transparent 42%, color-mix(in srgb, var(--status-info) 10%, transparent) 100%)',
      }}
    >
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              background:
                'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 82%, #ffffff), var(--accent-primary))',
              boxShadow: 'var(--accent-glow)',
            }}
          >
            <Sparkles size={17} color="#fff" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className="text-[15px] font-semibold tracking-tight"
              style={{
                background:
                  'linear-gradient(92deg, var(--text-primary) 55%, var(--accent-primary))',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Промтовая
            </span>
            <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
              v{getAppVersion()} · MIT
            </span>
          </div>
        </div>

        <div
          className="mt-3 flex items-center gap-2 rounded-md border px-2.5 py-1.5"
          style={{ background: 'var(--bg-panel)', borderColor: 'var(--border-subtle)' }}
        >
          <FolderIcon size={13} style={{ color: 'var(--accent-primary)' }} />
          <span className="text-[12px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Моя база
          </span>
          <span className="ml-auto text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            {counts.all}
          </span>
        </div>
      </div>

      {/* New prompt button */}
      <div className="px-4">
        <Button variant="primary" size="md" className="w-full" onClick={handleNewPrompt}>
          <Plus size={15} strokeWidth={2.5} /> Новый промпт
        </Button>
      </div>

      {/* Search */}
      <div className="px-4 pt-3">
        <div
          className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 transition-colors focus-within:border-[var(--accent-primary)]"
          style={{ background: 'var(--bg-panel)', borderColor: 'var(--border-subtle)' }}
        >
          <Search size={13} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={searchRef}
            type="text"
            placeholder="Поиск промптов..."
            aria-label="Поиск промптов"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-[12.5px] outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <kbd
            className="rounded px-1.5 py-0.5 font-mono text-[9px]"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
          >
            Ctrl+K
          </kbd>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4 flex-1 overflow-y-auto px-2">
        <NavItem
          icon={<FileText size={14} />}
          label="Все промпты"
          count={counts.all}
          active={selectedFolderId === 'all'}
          onClick={() => selectFolder('all')}
        />
        <NavItem
          icon={<Star size={14} />}
          label="Избранное"
          count={counts.starred}
          active={selectedFolderId === 'starred'}
          onClick={() => selectFolder('starred')}
        />
        <NavItem
          icon={<Package size={14} />}
          label="Склад полезностей"
          count={resources.length || undefined}
          onClick={openLibrary}
        />
        <NavItem
          icon={<Rss size={14} />}
          label="Источники коллекций"
          count={promptSources.filter((s) => s.enabled).length || undefined}
          onClick={openSources}
        />
        {/* §8.2: пункт больше не открывает окно горячих клавиш */}
        <NavItem
          icon={<Hash size={14} />}
          label="По тегам"
          count={activeTagFilters.length || undefined}
          onClick={openTagModal}
        />

        <div className="my-3 h-px" style={{ background: 'var(--border-subtle)' }} />

        {/* Folders */}
        <div className="mb-1.5 flex items-center justify-between px-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Папки
          </span>
          <button
            onClick={() => openFolderModal(null)}
            className="rounded p-0.5 transition-colors hover:bg-white/5"
            style={{ color: 'var(--text-secondary)' }}
            title="Создать папку"
            aria-label="Создать папку"
          >
            <Plus size={13} />
          </button>
        </div>

        <div
          role="tree"
          aria-label="Папки"
          onDragOver={(e) => {
            // Бросок мимо строк = перенос в корень
            if (!dragId) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
          }}
          onDrop={(e) => {
            if (!dragId) return;
            e.preventDefault();
            moveFolder(dragId, null);
            setDragId(null);
            setDragOverId(null);
          }}
        >
          {rootFolders.map((f) => (
            <FolderRow
              key={f.id}
              folder={f}
              depth={0}
              folders={folders}
              counts={counts}
              selectedFolderId={selectedFolderId}
              expanded={expanded}
              setExpanded={setExpanded}
              dragId={dragId}
              dragOverId={dragOverId}
              setDragId={setDragId}
              setDragOverId={setDragOverId}
              setMenu={setMenu}
              selectFolder={selectFolder}
              moveFolder={moveFolder}
              moveFolderUp={moveFolderUp}
              moveFolderDown={moveFolderDown}
              openDeleteFolder={openDeleteFolder}
            />
          ))}
        </div>

        <button
          onClick={() => openFolderModal(null)}
          className="mt-1 flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-[12px] transition-colors"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          <Plus size={12} /> Новая папка
        </button>

        <div className="my-3 h-px" style={{ background: 'var(--border-subtle)' }} />

        {/* Tags — кап рендера: на базах в тысячи промтов тегов сотни/тысячи,
            рендерить все — дорого на каждый чих стора. Остальные — по кнопке. */}
        <div className="mb-1.5 flex items-center justify-between px-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Теги
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 px-2.5 pb-3">
          {(showAllTags ? tags : tags.slice(0, 40)).map((t) => {
            const active = activeTagFilters.includes(t.name);
            return (
              <button
                key={t.id}
                onClick={() => toggleTagFilter(t.name)}
                aria-pressed={active}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-mono transition-colors"
                style={{
                  background: active ? 'var(--accent-subtle)' : 'var(--bg-elevated)',
                  color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                }}
              >
                <span style={{ color: 'var(--accent-primary)' }}>#</span>{t.name}
                <span style={{ color: 'var(--text-muted)' }}>{t.count}</span>
              </button>
            );
          })}
          {tags.length > 40 && (
            <button
              onClick={() => setShowAllTags((v) => !v)}
              className="btn-press rounded px-1.5 py-0.5 text-[10.5px] font-medium transition-colors"
              style={{ color: 'var(--accent-primary)', background: 'var(--bg-elevated)' }}
            >
              {showAllTags ? 'Свернуть' : `Показать все (${tags.length})`}
            </button>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div
        className="flex items-center justify-between border-t px-2 py-2"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <IconButton
          title={nyfxEnabled ? 'Выключить новогоднее оформление' : 'Включить новогоднее оформление'}
          active={nyfxEnabled}
          onClick={() => {
            setNyFx(!nyfxEnabled);
            pushToast({
              type: 'info',
              message: nyfxEnabled ? 'Новогоднее оформление выключено' : 'Новогоднее оформление включено',
            });
          }}
        >
          <Snowflake size={15} />
        </IconButton>
        <IconButton title="Настройки" onClick={openSettings}><Settings size={15} /></IconButton>
        <IconButton title="Импорт" onClick={handleImportClick}><Upload size={15} /></IconButton>
        <IconButton title="Обновить базу промтов" onClick={handleUpdateCatalog}><CloudDownload size={15} /></IconButton>
        <IconButton title="Экспорт" onClick={openExport}><Download size={15} /></IconButton>
        <IconButton title="Горячие клавиши" onClick={openShortcuts}><Keyboard size={15} /></IconButton>
        <IconButton title="Telegram @dev_aitech" onClick={() => openExternal('https://t.me/dev_aitech')}><Send size={15} /></IconButton>
        <input ref={fileInputRef} type="file" accept=".prmt,.json,.md,.txt" className="hidden" onChange={handleFileInput} />
        <span
          className="ml-1 truncate rounded px-1.5 py-0.5 text-[9px] font-mono"
          style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
          title="Лицензия MIT · © Pavel K. / Neurocode"
        >
          MIT
        </span>
      </div>

      {menu && (
        <FolderContextMenu
          folderId={menu.id}
          x={menu.x}
          y={menu.y}
          onClose={() => setMenu(null)}
        />
      )}
    </aside>
  );
});

const NavItem = ({
  icon,
  label,
  count,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  count?: number;
  active?: boolean;
  onClick: () => void;
}) => (
  <div
    className={cn('mb-0.5 flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-[12.5px] transition-colors')}
    style={{
      background: active ? 'var(--accent-subtle)' : 'transparent',
      color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
    }}
    onClick={onClick}
    onMouseEnter={(e) => {
      if (!active) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)';
    }}
    onMouseLeave={(e) => {
      if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent';
    }}
  >
    {icon}
    <span className="flex-1 font-medium">{label}</span>
    {count !== undefined && (
      <span
        className="rounded px-1.5 py-0 text-[10px] font-mono"
        style={{
          background: active ? 'rgba(255,107,53,0.15)' : 'var(--bg-elevated)',
          color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
        }}
      >
        {count}
      </span>
    )}
  </div>
);

export default Sidebar;
