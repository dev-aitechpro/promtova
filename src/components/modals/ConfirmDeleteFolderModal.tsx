// Подтверждение удаления папки с выбором стратегии promote/cascade (§8.6, §5.4 ТЗ).
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { usePromtovaStore, useUIStore } from '../../store/usePromtovaStore';
import { getDescendantIds } from '../../utils/folders';
import { AlertTriangle, Trash2 } from 'lucide-react';

const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
};

const ConfirmDeleteFolderModal = () => {
  const {
    deleteFolderId,
    closeDeleteFolder,
    pushToast,
    deleteStrategy,
    setDeleteStrategy,
  } = useUIStore();
  const { folders, deleteFolder, countFolderPrompts } = usePromtovaStore();

  const folder = folders.find((f) => f.id === deleteFolderId);
  const subfolderCount = deleteFolderId ? getDescendantIds(folders, deleteFolderId).length : 0;
  const promptCount = deleteFolderId ? countFolderPrompts(deleteFolderId) : 0;

  // Стратегия актуальна только если есть, что поднять (подпапки или промпты).
  const hasContent = promptCount > 0 || subfolderCount > 0;

  const confirm = () => {
    if (!deleteFolderId || !folder) return;
    deleteFolder(deleteFolderId, deleteStrategy);
    pushToast({
      type: 'warning',
      message:
        deleteStrategy === 'promote' && hasContent
          ? `Папка «${folder.name}» удалена, содержимое поднято на уровень родителя`
          : `Папка «${folder.name}» удалена`,
    });
    closeDeleteFolder();
  };

  return (
    <Modal
      open={!!deleteFolderId}
      onClose={closeDeleteFolder}
      title="Удалить папку"
      width="480px"
      footer={
        <>
          <Button variant="ghost" onClick={closeDeleteFolder}>Отмена</Button>
          <Button variant="danger" onClick={confirm}>
            <Trash2 size={13} /> Удалить
          </Button>
        </>
      }
    >
      <div className="flex gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
          style={{ background: 'rgba(229,107,111,0.12)', color: 'var(--status-error)' }}
        >
          <AlertTriangle size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
            Удалить папку <strong>«{folder?.name ?? ''}»</strong>?
          </p>
          {hasContent ? (
            <p className="mt-1.5 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
              В папке{' '}
              <strong style={{ color: 'var(--status-error)' }}>
                {promptCount} {plural(promptCount, 'промпт', 'промпта', 'промптов')}
              </strong>
              {subfolderCount > 0 && (
                <>
                  {' '}и{' '}
                  <strong style={{ color: 'var(--status-error)' }}>
                    {subfolderCount} {plural(subfolderCount, 'вложенная папка', 'вложенные папки', 'вложенных папок')}
                  </strong>
                </>
              )}
              . Выберите способ удаления:
            </p>
          ) : (
            <p className="mt-1.5 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
              Папка пуста — действие необратимо.
            </p>
          )}

          {hasContent && (
            <div className="mt-3 space-y-1.5">
              <label
                className="flex items-center gap-2 rounded-md border px-2.5 py-2 text-[12px]"
                style={{
                  background: deleteStrategy === 'promote' ? 'var(--bg-active)' : 'transparent',
                  borderColor:
                    deleteStrategy === 'promote' ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <input
                  type="radio"
                  name="strategy"
                  checked={deleteStrategy === 'promote'}
                  onChange={() => setDeleteStrategy('promote')}
                />
                <span className="font-medium">Поднять содержимое</span>
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  — подпапки и промпты переместятся в родителя
                </span>
              </label>
              <label
                className="flex items-center gap-2 rounded-md border px-2.5 py-2 text-[12px]"
                style={{
                  background: deleteStrategy === 'cascade' ? 'var(--bg-active)' : 'transparent',
                  borderColor:
                    deleteStrategy === 'cascade' ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <input
                  type="radio"
                  name="strategy"
                  checked={deleteStrategy === 'cascade'}
                  onChange={() => setDeleteStrategy('cascade')}
                />
                <span className="font-medium" style={{ color: 'var(--status-error)' }}>Удалить всё</span>
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  — папка, подпапки и все промпты
                </span>
              </label>
            </div>
          )}

          <p className="mt-2 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
            Действие необратимо. Перед удалением можно выгрузить базу через «Экспорт».
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteFolderModal;
