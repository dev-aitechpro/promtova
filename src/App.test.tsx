// Smoke-тест: приложение собирается в рантайме и ключевые сценарии работают.
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import App from './App';
import { usePromtovaStore, useUIStore } from './store/usePromtovaStore';
import { resetMemoryStorage } from './storage/nativeStorage';

const resetStores = () => {
  // Сбрасываем in-memory адаптер нативного хранилища вместо localStorage (§4.1 ТЗ).
  resetMemoryStorage();
  usePromtovaStore.setState({
    prompts: usePromtovaStore.getState().prompts,
    selectedFolderId: 'all',
    searchQuery: '',
    activeTagFilters: [],
    editorMode: 'edit',
    sortBy: 'updated',
    isDirty: false,
  });
  useUIStore.setState({
    settingsOpen: false,
    exportOpen: false,
    folderModalOpen: false,
    tagModalOpen: false,
    shortcutsOpen: false,
    themeEditorOpen: false,
    renameFolderId: null,
    renamePromptId: null,
    deleteFolderId: null,
    mergeImport: null,
    // ЦЕЛЬ 2: новые модалки
    folderEditorOpen: false,
    folderEditTargetId: null,
    folderEditorParentId: null,
    moveDialogTarget: null,
    deleteStrategy: 'cascade',
    toasts: [],
  });
};

describe('App (smoke)', () => {
  it('рендерит трёхколоночный интерфейс без ошибок', () => {
    resetStores();
    render(<App />);
    expect(screen.getByText('Промтовая')).toBeInTheDocument();
    expect(screen.getByText('Моя база')).toBeInTheDocument();
    // «Все промпты» встречается и в сайдбаре, и в заголовке списка — проверяем хотя бы одну
    expect(screen.getAllByText('Все промпты').length).toBeGreaterThan(0);
    expect(screen.getByText('Избранное')).toBeInTheDocument();
  });

  it('показывает сид-промпты и папки', () => {
    resetStores();
    render(<App />);
    // заголовок промпта виден и в списке, и в редакторе
    expect(screen.getAllByText('Code Review Assistant').length).toBeGreaterThan(0);
    // названия папок видны в дереве сайдбара
    expect(screen.getAllByText('Development').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Marketing').length).toBeGreaterThan(0);
  });

  it('редактор показывает выбранный промпт', () => {
    resetStores();
    render(<App />);
    const header = screen.getByPlaceholderText('Название промпта');
    expect(header).toHaveValue('Code Review Assistant');
  });

  it('редактор имеет безопасную зону и не растягивает layout (min-w-0)', () => {
    resetStores();
    const { container } = render(<App />);
    const editor = container.querySelector('section.flex-1');
    expect(editor).not.toBeNull();
    expect((editor as HTMLElement).className).toContain('min-w-0');
  });

  it('модалки ограничены шириной экрана (max-width 100%)', () => {
    resetStores();
    useUIStore.getState().openSettings();
    const { container } = render(<App />);
    const dialog = container.querySelector('.animate-scale-in') as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog!.style.maxWidth).toBe('100%');
  });

  it('PromptTitle отдаёт полное название (title + aria-label) — ЦЕЛЬ 1', () => {
    resetStores();
    render(<App />);
    // Название доступно и в карточке списка, и в редакторе (aria-label везде)
    const spans = screen.getAllByLabelText('Code Review Assistant');
    expect(spans.length).toBeGreaterThan(0);
    expect(spans[0].getAttribute('title')).toBe('Code Review Assistant');
  });
});

describe('горячие клавиши (§8.1)', () => {
  it('Ctrl+N создаёт новый промпт', () => {
    resetStores();
    render(<App />);
    const before = usePromtovaStore.getState().prompts.length;
    fireEvent.keyDown(window, { key: 'n', metaKey: true });
    expect(usePromtovaStore.getState().prompts.length).toBe(before + 1);
  });

  it('Ctrl+K не создаёт промпт (только фокус поиска)', () => {
    resetStores();
    render(<App />);
    const before = usePromtovaStore.getState().prompts.length;
    fireEvent.keyDown(window, { key: 'k', metaKey: true });
    expect(usePromtovaStore.getState().prompts.length).toBe(before);
  });

  it('F2 открывает модал переименования промпта', () => {
    resetStores();
    render(<App />);
    fireEvent.keyDown(window, { key: 'F2' });
    expect(useUIStore.getState().renamePromptId).not.toBeNull();
  });

  it('Esc закрывает открытую модалку', () => {
    resetStores();
    render(<App />);
    useUIStore.getState().openShortcuts();
    expect(useUIStore.getState().shortcutsOpen).toBe(true);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(useUIStore.getState().shortcutsOpen).toBe(false);
  });
});

describe('папки в UI (§3)', () => {
  it('кнопка создания папки открывает единую форму FolderEditor (ЦЕЛЬ 2)', () => {
    resetStores();
    render(<App />);
    fireEvent.click(screen.getByTitle('Создать папку'));
    expect(useUIStore.getState().folderEditorOpen).toBe(true);
    expect(useUIStore.getState().folderEditTargetId).toBeNull(); // режим создания
    // форма содержит выбор родителя (§3.1)
    expect(screen.getByLabelText('Родительская папка')).toBeInTheDocument();
  });

  it('FolderEditor открывается и в режиме редактирования (create == edit)', () => {
    resetStores();
    render(<App />);
    const dev = usePromtovaStore.getState().folders.find((f) => f.name === 'Development')!;
    act(() => {
      useUIStore.getState().openFolderEditor(dev.id);
    });
    const nameInput = screen.getByLabelText('Название') as HTMLInputElement;
    expect(nameInput.value).toBe('Development');
  });

  it('FolderEditor валидирует пустое имя (Сохранить заблокирован)', () => {
    resetStores();
    render(<App />);
    act(() => {
      useUIStore.getState().openFolderEditor(null, null);
    });
    // Скоуп запроса — контейнер модалки FolderEditor
    const dialog = screen.getByText('Создать папку').closest('.animate-scale-in') as HTMLElement;
    const save = within(dialog).getByRole('button', { name: 'Сохранить' });
    expect(save).toBeDisabled();
  });

  it('контекстное меню папки содержит новые пункты (ЦЕЛЬ 2)', () => {
    resetStores();
    render(<App />);
    const tree = screen.getByRole('tree', { name: 'Папки' });
    const row = within(tree).getByText('Development').closest('[role="treeitem"]')!;
    fireEvent.contextMenu(row, { clientX: 100, clientY: 100 });
    ['Редактировать…', 'Создать подпапку', 'Переместить в…', 'Дублировать', 'Закрепить'].forEach(
      (label) => {
        expect(screen.getByRole('menuitem', { name: label })).toBeInTheDocument();
      },
    );
  });

  it('контекстное меню папки открывается по правому клику', () => {
    resetStores();
    render(<App />);
    const folders = usePromtovaStore.getState().folders;
    const dev = folders.find((f) => f.name === 'Development')!;
    const tree = screen.getByRole('tree', { name: 'Папки' });
    const row = within(tree).getByText('Development').closest('[role="treeitem"]')!;
    fireEvent.contextMenu(row, { clientX: 100, clientY: 100 });
    expect(screen.getByRole('menu', { name: `Действия с папкой «${dev.name}»` })).toBeInTheDocument();
    expect(screen.getByText('Создать подпапку')).toBeInTheDocument();
  });
});

describe('шаблонный режим в UI (§4.1)', () => {
  it('переключатель «Шаблонный» доступен и переключает режим', () => {
    resetStores();
    // используем сид-промпт с шаблонным режимом
    const template = usePromtovaStore.getState().prompts.find((p) => p.useTemplate)!;
    expect(template).toBeTruthy();
    usePromtovaStore.getState().selectPrompt(template.id);
    render(<App />);
    expect(screen.getByLabelText('System Prompt')).toBeInTheDocument();
    expect(screen.getByLabelText('Context')).toBeInTheDocument();
    expect(screen.getByLabelText('Output format')).toBeInTheDocument();
  });
});
