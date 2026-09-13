// Единая форма редакции папки: create == edit (ЦЕЛЬ 2, §5.1).
import { useEffect, useMemo, useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { usePromtovaStore, useUIStore } from '../../store/usePromtovaStore';
import {
  FOLDER_COLORS,
  FOLDER_ICONS,
  FOLDER_ICON_KEYS,
  folderPath,
  getDescendantIds,
  type FolderIconKey,
} from '../../utils/folders';
import { Check, Trash2 } from 'lucide-react';

const FolderEditor = () => {
  const {
    folderEditorOpen,
    folderEditTargetId,
    folderEditorParentId,
    closeFolderEditor,
    openDeleteFolder,
    pushToast,
  } = useUIStore();
  const { folders, createFolder, updateFolder } = usePromtovaStore();

  const editing = folderEditTargetId !== null;
  const target = editing ? folders.find((f) => f.id === folderEditTargetId) : undefined;

  const [name, setName] = useState('');
  const [parentId, setParentId] = useState<string | null>(null);
  const [icon, setIcon] = useState<FolderIconKey>('Folder');
  const [color, setColor] = useState('#FF6B35');
  const [iconColor, setIconColor] = useState('#FFFFFF');
  const [background, setBackground] = useState('transparent');
  const [isPinned, setPinned] = useState(false);
  const [isExpanded, setExpanded] = useState(true);

  // Сброс формы при открытии.
  useEffect(() => {
    if (!folderEditorOpen) return;
    setName(target?.name ?? '');
    setParentId(editing ? (target?.parent ?? null) : (folderEditorParentId ?? null));
    setIcon((target?.icon as FolderIconKey) ?? 'Folder');
    setColor(target?.color ?? '#FF6B35');
    setIconColor(target?.iconColor ?? '#FFFFFF');
    setBackground(target?.background ?? 'transparent');
    setPinned(target?.isPinned ?? false);
    setExpanded(target?.isExpanded ?? true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folderEditorOpen]);

  // Список целей для выбора родителя: исключаем саму папку и её потомков при редактировании.
  const parentTargets = useMemo(() => {
    if (!editing || !folderEditTargetId) return folders;
    const excluded = new Set([
      folderEditTargetId,
      ...getDescendantIds(folders, folderEditTargetId),
    ]);
    return folders.filter((f) => !excluded.has(f.id));
  }, [folders, editing, folderEditTargetId]);

  const duplicateName = (parent: string | null) =>
    folders.some(
      (f) => f.name === name.trim() && (f.parent ?? null) === parent && f.id !== folderEditTargetId,
    );

  const submit = () => {
    const clean = name.trim();
    if (!clean) {
      pushToast({ type: 'warning', message: 'Введите название папки' });
      return;
    }
    if (duplicateName(parentId)) {
      pushToast({ type: 'warning', message: 'Папка с таким названием уже есть здесь' });
      return;
    }
    if (editing && folderEditTargetId) {
      updateFolder(folderEditTargetId, {
        name: clean,
        parent: parentId,
        icon,
        color,
        iconColor,
        background,
        isPinned,
        isExpanded,
      });
      pushToast({ type: 'success', message: `Папка «${clean}» обновлена` });
      closeFolderEditor();
      return;
    }
    // Создание: базовые поля через createFolder, затем дописываем расширенные поля.
    const before = usePromtovaStore.getState().folders.length;
    createFolder(clean, { parent: parentId ?? null, icon, color });
    const created = usePromtovaStore
      .getState()
      .folders.find((f) => f.name === clean && (f.parent ?? null) === parentId);
    if (created) {
      updateFolder(created.id, { iconColor, background, isPinned, isExpanded });
    } else if (usePromtovaStore.getState().folders.length === before) {
      pushToast({ type: 'warning', message: 'Папка с таким названием уже есть здесь' });
      return;
    }
    pushToast({ type: 'success', message: `Папка «${clean}» создана` });
    closeFolderEditor();
  };

  const onDelete = () => {
    if (!editing || !folderEditTargetId) return;
    closeFolderEditor();
    openDeleteFolder(folderEditTargetId);
  };

  return (
    <Modal
      open={folderEditorOpen}
      onClose={closeFolderEditor}
      title={editing ? 'Редактировать папку' : 'Создать папку'}
      width="480px"
      footer={
        <>
          {editing && (
            <Button variant="danger" onClick={onDelete}>
              <Trash2 size={13} /> Удалить…
            </Button>
          )}
          <Button variant="ghost" onClick={closeFolderEditor}>
            Отмена
          </Button>
          <Button variant="primary" onClick={submit} disabled={!name.trim()}>
            Сохранить
          </Button>
        </>
      }
    >
<div className="space-y-4">
        {/* Имя */}
        <div>
          <label
            htmlFor="folder-editor-name"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-secondary)' }}
          >
            Название
          </label>
          <input
            id="folder-editor-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            autoFocus
            placeholder="Например, ChatGPT"
            className="w-full rounded-md border px-3 py-2 text-[13px] outline-none"
            style={{
              background: 'var(--bg-panel)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-primary)',
            }}
          />
        </div>

        {/* Родитель */}
        <div>
          <label
            htmlFor="folder-editor-parent"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-secondary)' }}
          >
            Родительская папка
          </label>
          <select
            id="folder-editor-parent"
            value={parentId ?? ''}
            onChange={(e) => setParentId(e.target.value || null)}
            className="w-full rounded-md border px-3 py-2 text-[13px] outline-none"
            style={{
              background: 'var(--bg-panel)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-primary)',
            }}
          >
            <option value="">Корневая папка</option>
            {parentTargets.map((f) => (
              <option key={f.id} value={f.id}>
                {folderPath(folders, f.id)}
              </option>
            ))}
          </select>
        </div>

        {/* Иконка */}
        <div>
          <span
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-secondary)' }}
          >
            Иконка
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FOLDER_ICON_KEYS.map((key) => {
              const Icon = FOLDER_ICONS[key];
              const selected = icon === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setIcon(key)}
                  aria-pressed={selected}
                  title={key}
                  className="flex h-9 w-9 items-center justify-center rounded-md border transition-colors"
                  style={{
                    background: 'var(--bg-panel)',
                    borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: selected ? iconColor : 'var(--text-secondary)',
                  }}
                >
                  <Icon size={15} />
                </button>
              );
            })}
          </div>
        </div>
<div className="grid grid-cols-3 gap-3">
          <div>
            <span
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              Цвет
            </span>
            <div className="flex flex-wrap gap-1">
              {FOLDER_COLORS.slice(0, 6).map((c) => {
                const selected = color.toLowerCase() === c.toLowerCase();
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className="flex h-6 w-6 items-center justify-center rounded-full border"
                    style={{
                      background: c,
                      borderColor: selected ? 'var(--text-primary)' : 'var(--border-subtle)',
                    }}
                  >
                    {selected && <Check size={11} color="#fff" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="mt-1 h-6 w-full cursor-pointer"
            />
          </div>
          <div>
            <span
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              Цвет иконки
            </span>
            <input
              type="color"
              value={iconColor}
              onChange={(e) => setIconColor(e.target.value)}
              className="h-6 w-full cursor-pointer"
            />
          </div>
          <div>
            <span
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              Фон
            </span>
            <select
              value={background === 'transparent' ? 'transparent' : 'custom'}
              onChange={(e) =>
                setBackground(e.target.value === 'transparent' ? 'transparent' : '#3A3327')
              }
              className="w-full rounded border px-1 py-1 text-[11px] outline-none"
              style={{
                background: 'var(--bg-panel)',
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <option value="transparent">Прозрачный</option>
              <option value="custom">Цветной</option>
            </select>
            <input
              type="color"
              value={background === 'transparent' ? '#3A3327' : background}
              onChange={(e) => setBackground(e.target.value)}
              className="mt-1 h-6 w-full cursor-pointer"
            />
          </div>
        </div>

        {/* Флаги */}
        <div className="flex gap-4">
          <label
            className="flex items-center gap-1.5 text-[12px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <input type="checkbox" checked={isPinned} onChange={(e) => setPinned(e.target.checked)} />
            Закрепить
          </label>
          <label
            className="flex items-center gap-1.5 text-[12px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <input
              type="checkbox"
              checked={isExpanded}
              onChange={(e) => setExpanded(e.target.checked)}
            />
            Раскрыта
          </label>
        </div>
      </div>
    </Modal>
  );
};

export default FolderEditor;