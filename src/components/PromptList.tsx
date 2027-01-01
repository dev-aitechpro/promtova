import { useState, useMemo, useRef, useEffect, useDeferredValue, memo } from 'react';
import Button from './ui/Button';
import { IconButton } from './ui/Button';
import { usePromtovaStore, useUIStore } from '../store/usePromtovaStore';
import { useShallow } from 'zustand/react/shallow';
import { extractVariables, formatRelative, getPromptText } from '../utils/promtova';
import { buildSearchEntry, searchPrompts, type SearchEntry } from '../utils/promptSearch';
import { folderNameById, folderPath } from '../utils/folders';
import type { Prompt } from '../shared/types';
import { Plus, Star, FileText, X, Check, Zap, ArrowUpDown, Pencil, Type, FolderInput } from 'lucide-react';
import { copyToClipboard } from '../utils/copy';

// Виртуализация списка: все карточки одной фиксированной высоты (CSS h-full),
// поэтому смещения считаются арифметикой без измерения DOM. Раньше высоты
// измерялись ref-колбэком и кешировались в Map, но пересчёт окна не зависел от
// них: карточки (146-185 px при оценке 148) наезжали друг на друга на 30+ px,
// а ref-колбэк на каждом рендере делал принудительный reflow.
const CARD_HEIGHT = 164;
const CARD_GAP = 6;
const ROW_STRIDE = CARD_HEIGHT + CARD_GAP;
const OVERSCAN_ROWS = 5;

// Кэш меток времени по объекту промта: сортировка на 6k+ записей не парсит даты в компараторе
const tsCache = new WeakMap<Prompt, { created: number; updated: number }>();
const tsOf = (p: Prompt, key: 'created' | 'updated'): number => {
  let c = tsCache.get(p);
  if (!c) {
    c = { created: Date.parse(p.createdAt) || 0, updated: Date.parse(p.updatedAt) || 0 };
    tsCache.set(p, c);
  }
  return c[key];
};

// =============== Prompt List ===============
const PromptList = () => {
  // Селектор вместо подписки на весь стор: список не перерисовывается от
  // изменений редактора/настроек, которые его не касаются.
  const {
    prompts,
    folders,
    selectedPromptId,
    selectedFolderId,
    searchQuery,
    activeTagFilters,
    sortBy,
    setSortBy,
  } = usePromtovaStore(
    useShallow((s) => ({
      prompts: s.prompts,
      folders: s.folders,
      selectedPromptId: s.selectedPromptId,
      selectedFolderId: s.selectedFolderId,
      searchQuery: s.searchQuery,
      activeTagFilters: s.activeTagFilters,
      sortBy: s.sortBy,
      setSortBy: s.setSortBy,
    })),
  );
  const [sortOpen, setSortOpen] = useState(false);
  const sortWrapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportH, setViewportH] = useState(800);
  // Список не обязан пересчитываться на каждое нажатие в редакторе: обновление
  // приходит отложенно (React успевает отрисовать ввод в textarea), а сам
  // пересчёт/сортировка 6k промтов не блокирует печатание.
  const deferredPrompts = useDeferredValue(prompts);
  const onListScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      setScrollTop(el.scrollTop);
      setViewportH(el.clientHeight);
    });
  };
  // Высота области списка меняется при ресайзе окна/панелей — окно
  // виртуализации должно знать актуальную высоту, а не только при скролле.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (el.clientHeight > 0) setViewportH(el.clientHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Закрытие дропдауна сортировки по клику вне — без полноэкранного overlay,
  // который ранее блокировал клики по редактору
  useEffect(() => {
    if (!sortOpen) return;
    const onDown = (e: MouseEvent) => {
      if (sortWrapRef.current && !sortWrapRef.current.contains(e.target as Node)) setSortOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setSortOpen(false); };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onEsc);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onEsc);
    };
  }, [sortOpen]);

  // Deferred-запрос: ввод в поле поиска не ждёт пересчёта фильтра — React
  // обновит список отложенно, когда будет готов; эхо ввода остаётся мгновенным.
  const deferredQuery = useDeferredValue(searchQuery);
  const hasQuery = deferredQuery.trim().length > 0;
  // Сброс прокрутки при смене фильтра/поиска — окно виртуализации начинается сверху
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setScrollTop(0);
  }, [deferredQuery, selectedFolderId, activeTagFilters, sortBy]);
  // Индекс строится один раз на версию базы и переиспользуется: очистка строки
  // поиска его больше не выбрасывает (раньше повторный ввод заново гонял 123
  // таймера по 50 промтов ≈ 0.6 с). Прогрев идёт в простое после старта, чтобы
  // первый поиск был мгновенным; если пользователь начал искать раньше —
  // сборка продолжается приоритетно кусками по ~8 мс без длинных задач.
  type IndexState = {
    prompts: typeof deferredPrompts;
    entries: SearchEntry[];
    next: number;
    complete: boolean;
  };
  const indexRef = useRef<IndexState | null>(null);
  const [searchIndex, setSearchIndex] = useState<SearchEntry[]>([]);
  useEffect(() => {
    const current = indexRef.current;
    // База изменилась, но поиск не активен, а индекс уже был готов: не
    // пересобираем на каждую букву в редакторе — сделаем это при первом запросе.
    if (!hasQuery && current?.complete && current.prompts !== deferredPrompts) return;
    let st = current;
    if (!st || st.prompts !== deferredPrompts) {
      if (current) setSearchIndex([]);
      st = { prompts: deferredPrompts, entries: [], next: 0, complete: false };
      indexRef.current = st;
    }
    if (st.complete) {
      setSearchIndex(st.entries);
      return;
    }
    let cancelled = false;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let channel: MessageChannel | null = null;
    const state = st;

    const done = (): boolean => {
      if (state.next >= state.prompts.length) {
        state.complete = true;
        setSearchIndex(state.entries);
        return true;
      }
      return false;
    };
    const fastSlice = () => {
      if (cancelled) return;
      const start = performance.now();
      while (state.next < state.prompts.length) {
        state.entries.push(buildSearchEntry(state.prompts[state.next++]));
        // Проверяем время после каждого промта: в базе есть кластеры
        // подряд идущих гигантских системных промтов (по 0.5–1.4 МБ),
        // и шаг «раз в 16» давал длинные задачи на 150–250 мс.
        if (performance.now() - start >= 8) break;
      }
      if (done()) return;
      channel = new MessageChannel();
      channel.port1.onmessage = () => {
        channel?.port1.close();
        channel = null;
        fastSlice();
      };
      channel.port2.postMessage(null);
    };
    const scheduleIdle = () => {
      if (cancelled) return;
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(idleSlice, { timeout: 600 });
      } else {
        timerId = setTimeout(() => {
          if (cancelled) return;
          const start = performance.now();
          while (state.next < state.prompts.length) {
            state.entries.push(buildSearchEntry(state.prompts[state.next++]));
            if (performance.now() - start >= 6) break;
          }
          if (!done()) scheduleIdle();
        }, 0);
      }
    };
    const idleSlice = (deadline: IdleDeadline) => {
      if (cancelled) return;
      // Хотя бы один промт за срез: большие промты (~1 МБ) нормализуются ~20 мс,
      // это всё равно короче порога длинной задачи (50 мс).
      while (state.next < state.prompts.length) {
        state.entries.push(buildSearchEntry(state.prompts[state.next++]));
        if (deadline.timeRemaining() <= 1) break;
      }
      if (!done()) scheduleIdle();
    };

    // Сначала пробуем добрать кэшированные записи синхронно (после правки
    // одного промта пересборка 6k записей занимает пару миллисекунд).
    const startSync = performance.now();
    while (state.next < state.prompts.length) {
      state.entries.push(buildSearchEntry(state.prompts[state.next++]));
      if (performance.now() - startSync >= 8) break;
    }
    if (!done()) {
      if (hasQuery) fastSlice();
      else scheduleIdle();
    }
    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      if (channel) {
        channel.port1.close();
        channel.port2.close();
        channel = null;
      }
    };
  }, [deferredPrompts, hasQuery]);

  // Пока индекс не готов, пустой список — это не «ничего не найдено»:
  // показываем «Готовим поиск…», чтобы ожидание первого холодного поиска
  // не выглядело как ошибка/пустой результат.
  const searchPending =
    hasQuery && !(indexRef.current?.complete && indexRef.current.prompts === deferredPrompts);

  const filtered = useMemo(() => {
    // Поиск — глобальный по всей базе (папка не ограничивает): ключевые слова
    // из содержания находятся независимо от выбранной папки. Теги-фильтры
    // при этом продолжают действовать.
    if (deferredQuery.trim()) {
      let res = searchPrompts(searchIndex, deferredQuery).map((r) => r.prompt);
      if (activeTagFilters.length > 0) {
        res = res.filter((p) => activeTagFilters.every((t) => p.tags.includes(t)));
      }
      return res;
    }
    let res = deferredPrompts;
    if (selectedFolderId === 'starred') res = res.filter((p) => p.starred);
    else if (selectedFolderId !== 'all') {
      const name = folderNameById(folders, selectedFolderId);
      if (name) res = res.filter((p) => p.folder === name);
    }
    if (activeTagFilters.length > 0) {
      res = res.filter((p) => activeTagFilters.every((t) => p.tags.includes(t)));
    }
    res = [...res];
    if (sortBy === 'title') {
      res.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'usage') {
      res.sort((a, b) => b.usageCount - a.usageCount);
    } else {
      // Даты — один раз в Map на пересчёт (decorate), компаратор только вычитает числа:
      // WeakMap-доступ в компараторе (80k на сортировку 6k) оказался дороже.
      const times = new Map(res.map((p) => [p.id, tsOf(p, sortBy === 'created' ? 'created' : 'updated')]));
      res.sort((a, b) => (times.get(b.id) ?? 0) - (times.get(a.id) ?? 0));
    }
    return res;
  }, [deferredPrompts, searchIndex, folders, selectedFolderId, activeTagFilters, deferredQuery, sortBy]);

  // Виртуальное окно: фиксированный шаг строки — O(1), без обхода всей базы
  // и без измерений DOM на каждом рендере.
  const windowed = useMemo(() => {
    if (filtered.length === 0) return { start: 0, end: 0, total: 0 };
    const first = Math.floor(scrollTop / ROW_STRIDE);
    const start = Math.max(0, first - OVERSCAN_ROWS);
    const end = Math.min(
      filtered.length,
      Math.ceil((scrollTop + viewportH) / ROW_STRIDE) + OVERSCAN_ROWS,
    );
    return { start, end, total: filtered.length * ROW_STRIDE };
  }, [filtered, scrollTop, viewportH]);

  const footerStats = useMemo(
    () => ({
      starred: deferredPrompts.reduce((acc, p) => acc + (p.starred ? 1 : 0), 0),
      copies: deferredPrompts.reduce((acc, p) => acc + p.usageCount, 0),
    }),
    [deferredPrompts],
  );

  const folderTitle = searchQuery.trim()
    ? 'Поиск по всей базе'
    : selectedFolderId === 'all'
      ? 'Все промпты'
      : selectedFolderId === 'starred'
        ? 'Избранное'
        : folderNameById(folders, selectedFolderId) ?? 'Все промпты';

  const sortLabels: Record<string, string> = {
    updated: 'По обновлению',
    created: 'По созданию',
    title: 'По названию',
    usage: 'По использованию',
  };

  return (
    <section className="glass-panel flex h-full w-[340px] shrink-0 flex-col overflow-hidden rounded-2xl">
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {folderTitle}
            </h2>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {searchPending
                ? 'Готовим поиск…'
                : `${filtered.length} ${filtered.length === 1 ? 'промпт' : filtered.length < 5 ? 'промпта' : 'промптов'}`}
            </p>
          </div>
          <div className="relative" ref={sortWrapRef}>
            <IconButton title="Сортировка" onClick={() => setSortOpen((v) => !v)}>
              <ArrowUpDown size={14} />
            </IconButton>
            {sortOpen && (
                <div
                  className="animate-slide-down absolute right-0 top-10 z-20 w-44 overflow-hidden rounded-lg border"
                  style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-primary)', boxShadow: 'var(--shadow-md)' }}
                >
                  {(['updated', 'created', 'title', 'usage'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setSortBy(s);
                        setSortOpen(false);
                      }}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-[12px] transition-colors"
                      style={{
                        background: sortBy === s ? 'var(--accent-subtle)' : 'transparent',
                        color: sortBy === s ? 'var(--accent-primary)' : 'var(--text-primary)',
                      }}
                      onMouseEnter={(e) => {
                        if (sortBy !== s) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)';
                      }}
                      onMouseLeave={(e) => {
                        if (sortBy !== s) (e.currentTarget as HTMLElement).style.background = 'transparent';
                      }}
                    >
                      {sortLabels[s]}
                      {sortBy === s && <Check size={12} />}
                    </button>
                  ))}
                </div>
            )}
          </div>
        </div>

        {/* Tag filters */}
        {activeTagFilters.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Фильтры:
            </span>
            {activeTagFilters.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-mono"
                style={{ background: 'var(--accent-subtle)', color: 'var(--accent-primary)' }}
              >
                #{t}
                <button
                  onClick={() => usePromtovaStore.getState().toggleTagFilter(t)}
                  className="rounded-sm hover:bg-white/10"
                >
                  <X size={10} />
                </button>
              </span>
            ))}
            <button
              onClick={() => usePromtovaStore.getState().clearTagFilters()}
              className="text-[10px] underline"
              style={{ color: 'var(--text-muted)' }}
            >
              Сбросить
            </button>
          </div>
        )}
      </div>

      {/* List */}
      <div ref={scrollRef} onScroll={onListScroll} className="flex-1 overflow-y-auto px-2.5 pb-3">
        {filtered.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center px-6 text-center">
            <div
              className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <FileText size={22} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <p className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {searchPending
                ? 'Готовим поиск…'
                : searchQuery || activeTagFilters.length > 0
                  ? 'Ничего не найдено'
                  : 'Список пуст'}
            </p>
            <p className="mt-1.5 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
              {searchPending
                ? 'Индекс по всей базе строится один раз, дальше поиск мгновенный'
                : searchQuery || activeTagFilters.length > 0
                  ? 'Попробуйте изменить запрос или фильтры'
                  : 'Создайте свой первый промпт, чтобы начать'}
            </p>
            {!searchQuery && activeTagFilters.length === 0 && (
              <Button
                variant="primary"
                size="md"
                className="mt-4"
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
                <Plus size={13} /> Создать промпт
              </Button>
            )}
          </div>
        ) : (
          <div className="relative" style={{ height: windowed.total }}>
            {filtered.slice(windowed.start, windowed.end).map((p, i) => {
              const idx = windowed.start + i;
              return (
                <div
                  key={p.id}
                  className="absolute left-0 right-0"
                  style={{ top: idx * ROW_STRIDE, height: CARD_HEIGHT }}
                >
                  <PromptCard prompt={p} active={selectedPromptId === p.id} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer stats */}
      <div
        className="glass-chrome flex items-center justify-between border-t px-4 py-2 text-[10.5px]"
        style={{ borderColor: 'var(--glass-border)', color: 'var(--text-muted)' }}
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Star size={10} /> {footerStats.starred}
          </span>
          <span>·</span>
          <span>{footerStats.copies} копий</span>
        </div>
        <span className="font-mono">{filtered.length}/{prompts.length}</span>
      </div>
    </section>
  );
};

// memo: карточки перерисовываются только когда изменился их промпт или активность.
// Действия берём из getState() внутри, чтобы не тащить нестабильные колбэки сверху.
const PromptCard = memo(
  ({ prompt, active }: { prompt: Prompt; active: boolean }) => {
    const vars = useMemo(() => extractVariables(getPromptText(prompt)), [prompt]);
    return (
      <div
        onClick={() => usePromtovaStore.getState().selectPrompt(prompt.id)}
      className="prompt-card group relative box-border flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border p-3"
      style={{
        background: active
          ? 'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 24%, transparent), color-mix(in srgb, var(--bg-elevated) 62%, transparent))'
          : 'color-mix(in srgb, var(--bg-elevated) 46%, transparent)',
        borderColor: active ? 'color-mix(in srgb, var(--accent-primary) 55%, transparent)' : 'var(--glass-border)',
        boxShadow: active ? 'var(--accent-glow)' : undefined,
      }}
      onMouseEnter={(e) => {
        if (!active) {
          const el = e.currentTarget as HTMLElement;
          el.style.background = 'var(--glass-elevated)';
          el.style.borderColor = 'var(--glass-border-strong)';
          el.style.boxShadow = 'var(--shadow-md)';
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          const el = e.currentTarget as HTMLElement;
          el.style.background = 'color-mix(in srgb, var(--bg-elevated) 46%, transparent)';
          el.style.borderColor = 'var(--glass-border)';
          el.style.boxShadow = '';
        }
      }}
    >
      <div className="flex h-10 shrink-0 items-start justify-between gap-2 overflow-hidden">
        <span
          title={prompt.title}
          className="prompt-title line-clamp-2 min-w-0 flex-1 break-words text-[13px] font-semibold leading-5"
          style={{ color: active ? 'var(--accent-primary)' : 'var(--text-primary)' }}
        >
          {prompt.title}
        </span>
        <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.stopPropagation();
              usePromtovaStore.getState().toggleStar(prompt.id);
            }}
            className="rounded p-1"
            style={{ color: prompt.starred ? 'var(--accent-primary)' : 'var(--text-muted)' }}
            title="В избранное"
          >
            <Star size={12} fill={prompt.starred ? 'currentColor' : 'none'} />
          </button>
          {/* Переименовать (§7.3) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              useUIStore.getState().openRenamePrompt(prompt.id);
            }}
            className="rounded p-1"
            style={{ color: 'var(--text-muted)' }}
            title="Переименовать (F2)"
            aria-label="Переименовать"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={async (e) => {
              e.stopPropagation();
              const ok = await copyToClipboard(prompt.title);
              useUIStore.getState().pushToast({ type: ok ? 'success' : 'error', message: ok ? 'Название скопировано' : 'Не удалось скопировать' });
            }}
            className="rounded p-1"
            style={{ color: 'var(--text-muted)' }}
            title="Копировать название"
            aria-label="Копировать название"
          >
            <Type size={12} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm(`Удалить "${prompt.title}"?`)) {
                usePromtovaStore.getState().deletePrompt(prompt.id);
                useUIStore.getState().pushToast({ type: 'warning', message: 'Промпт удалён' });
              }
            }}
            className="rounded p-1"
            style={{ color: 'var(--text-muted)' }}
            title="Удалить"
          >
            <X size={12} />
          </button>
        </div>
      </div>
      <p
        className="mt-1 line-clamp-2 h-[38px] shrink-0 overflow-hidden text-[11.5px] leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        {prompt.preview || prompt.content.slice(0, 100)}
      </p>
      {/* Переместить в папку */}
      <div className="mt-2 flex h-[21px] shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
        <FolderInput size={10} style={{ color: 'var(--text-muted)' }} />
        <select
          value={prompt.folder}
          onChange={(e) => {
            usePromtovaStore.getState().movePromptToFolder(prompt.id, e.target.value);
            useUIStore.getState().pushToast({ type: 'success', message: `Перемещён в «${e.target.value}»` });
          }}
          aria-label="Переместить в папку"
          title="Переместить в папку"
          className="max-w-[130px] rounded border px-1 py-0.5 text-[10px] outline-none"
          style={{ background: 'var(--bg-active)', color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          {usePromtovaStore.getState().folders.map((f) => (
            <option key={f.id} value={f.name}>{folderPath(usePromtovaStore.getState().folders, f.id)}</option>
          ))}
        </select>
      </div>
      <div className="mt-2 flex h-[18px] shrink-0 items-center justify-between gap-2 overflow-hidden">
        <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-hidden">
          {prompt.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded px-1.5 py-0.5 text-[9.5px] font-mono"
              style={{
                background: active ? 'rgba(255,107,53,0.15)' : 'var(--bg-active)',
                color: 'var(--accent-primary)',
              }}
            >
              #{t}
            </span>
          ))}
          {vars.length > 0 && (
            <span
              className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-mono"
              style={{ background: 'var(--bg-active)', color: 'var(--text-muted)' }}
            >
              <Zap size={8} /> {vars.length}
            </span>
          )}
        </div>
        <span className="shrink-0 text-[9.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
          {formatRelative(prompt.updatedAt)}
        </span>
      </div>
    </div>
    );
  },
);

export default PromptList;
