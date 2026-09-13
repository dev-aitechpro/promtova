// Модалка перемещения папки или промта (ЦЕЛЬ 2, §4.7/§5.x).
import { useEffect, useMemo, useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { usePromtovaStore, useUIStore } from '../../store/usePromtovaStore';
import { folderNameById, folderPath, getDescendantIds } from '../../utils/folders';
import { Folder, FolderOpen } from 'lucide-react';

const MoveDialog = () => {
  const { moveDialogTarget, closeMoveDialog, pushToast } = useUIStore();
  const { folders, moveFolder, movePrompt } = usePromtovaStore();
  const [targetId, setTargetId] = useState<string | null>(null);

  const open = moveDialogTarget !== null;

  // При открытии сбрасываем выбор.
  useEffect(() => {
    if (open) setTargetId(null);
  }, [open]);

  // Исключаем саму папку и её потомков как цели (для папок).
  const excluded = useMemo(() => {
    if (!moveDialogTarget || moveDialogTarget.entityType !== 'folder') return new Set<string>();
    return new Set([
      moveDialogTarget.entityId,
      ...getDescendantIds(folders, moveDialogTarget.entityId),
    ]);
  }, [moveDialogTarget, folders]);

  const targets = useMemo(
    () => folders.filter((f) => !excluded.has(f.id)),
    [folders, excluded],
  );

  if (!moveDialogTarget) return null;

  const label =
    moveDialogTarget.entityType === 'folder'
      ? folderNameById(folders, moveDialogTarget.entityId) ?? 'папка'
      : 'промпт';
  const rootName = 'Development';

  const submit = () => {
    if (!moveDialogTarget) return;
    if (moveDialogTarget.entityType === 'folder') {
      moveFolder(moveDialogTarget.entityId, targetId);
    } else {
      const destName = targetId
        ? folderNameById(folders, targetId) ?? rootName
        : rootName;
      movePrompt(moveDialogTarget.entityId, destName);
    }
    pushToast({
      type: 'success',
      message: targetId
        ? `Перемещено в «${folderNameById(folders, targetId)}»`
        : 'Перемещено в корень',
    });
    closeMoveDialog();
  };

  return (
    <Modal
      open={open}
      onClose={closeMoveDialog}
      title={moveDialogTarget.entityType === 'folder' ? 'Переместить папку' : 'Переместить промпт'}
      width="440px"
      footer={
        <>
          <Button variant="ghost" onClick={closeMoveDialog}>Отмена</Button>
          <Button variant="secondary" onClick={() => setTargetId(null)} disabled={targetId === null}>
            В корень
          </Button>
          <Button variant="primary" onClick={submit} disabled={targetId === null}>
            Переместить
          </Button>
        </>
      }
    >
      <div>
        <p className="mb-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
          Выберите целевую папку для «{label}»
        </p>
        <div className="max-h-64 overflow-y-auto rounded-md border" style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-panel)' }}>
          {targets.length === 0 && (
            <p className="px-3 py-2 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
              Нет доступных папок.
            </p>
          )}
          {targets.map((f) => {
            const selected = targetId === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setTargetId(f.id)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] transition-colors"
                style={{ background: selected ? 'var(--bg-active)' : 'transparent', color: 'var(--text-primary)' }}
                onMouseEnter={(e) => !selected && (e.currentTarget.style.background = 'var(--bg-hover)')}
                onMouseLeave={(e) => !selected && (e.currentTarget.style.background = 'transparent')}
              >
                {selected ? <FolderOpen size={13} style={{ color: 'var(--accent-primary)' }} /> : <Folder size={13} style={{ color: 'var(--text-muted)' }} />}
                <span className="min-w-0 flex-1 truncate">{folderPath(folders, f.id)}</span>
              </button>
            );
          })}
        </div>
        <button
          onClick={() => setTargetId(null)}
          className="mt-2 w-full rounded-md border px-3 py-1.5 text-[12px]"
          style={{ background: targetId === null ? 'var(--bg-active)' : 'var(--bg-panel)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
        >
          Корневая папка
        </button>
      </div>
    </Modal>
  );
};

export default MoveDialog;