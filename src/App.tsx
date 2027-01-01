import { useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { Sparkles } from 'lucide-react';
import { usePromtovaStore, useUIStore, useThemeStore, applyTheme } from './store/usePromtovaStore';
import { useGlobalHotkeys } from './hooks/useGlobalHotkeys';
import { useStoresHydrated } from './hooks/useStoresHydrated';

import Sidebar from './components/Sidebar';
import PromptList from './components/PromptList';
import Editor from './components/Editor';
import ToastStack from './components/ToastStack';
import UpdateBanner from './components/UpdateBanner';

import SettingsModal from './components/modals/SettingsModal';
import ExportModal from './components/modals/ExportModal';
import FolderEditor from './components/modals/FolderEditor';
import MoveDialog from './components/modals/MoveDialog';
import ShortcutsModal from './components/modals/ShortcutsModal';
import ThemeEditorModal from './components/modals/ThemeEditorModal';
import RenamePromptModal from './components/modals/RenamePromptModal';
import ConfirmDeleteFolderModal from './components/modals/ConfirmDeleteFolderModal';
import TagModal from './components/modals/TagModal';
import MergeModal from './components/modals/MergeModal';
import LibraryModal from './components/modals/LibraryModal';
import SourcesModal from './components/modals/SourcesModal';
import { SeasonalFx, NyRollbackBanner } from './components/SeasonalFx';

/** Загрузочный экран на время чтения файла данных (§2.4). */
const Splash = () => (
  <div className="flex h-screen w-screen flex-col items-center justify-center gap-3">
    <div
      className="animate-scale-in flex h-14 w-14 items-center justify-center rounded-2xl"
      style={{
        background:
          'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 82%, #ffffff), var(--accent-primary))',
        boxShadow: 'var(--accent-glow)',
      }}
    >
      <Sparkles size={26} color="#fff" strokeWidth={2.5} />
    </div>
    <p className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
      Загрузка базы промптов…
    </p>
  </div>
);

export default function App() {
  const { currentTheme, customThemes, nyfxEnabled } = useThemeStore(
    useShallow((s) => ({
      currentTheme: s.currentTheme,
      customThemes: s.customThemes,
      nyfxEnabled: s.nyfxEnabled,
    })),
  );
  const { selectPrompt, selectedPromptId } = usePromtovaStore();
  const hydrated = useStoresHydrated();

  // Горячие клавиши регистрируются один раз на всё приложение (§8.1)
  useGlobalHotkeys();

  // Apply theme
  useEffect(() => {
    applyTheme(currentTheme, customThemes);
  }, [currentTheme, customThemes]);

  // Новогодний оверлей: класс на body включает морозные кромки (см. index.css)
  useEffect(() => {
    document.body.classList.toggle('ny-mode', nyfxEnabled);
    return () => document.body.classList.remove('ny-mode');
  }, [nyfxEnabled]);

  // Auto-select first prompt on load
  useEffect(() => {
    if (selectedPromptId === null) {
      const first = usePromtovaStore.getState().prompts[0];
      if (first) selectPrompt(first.id);
    }
  }, [selectedPromptId, selectPrompt]);

  // Фоновая проверка обновлений коллекций GitHub: только в Electron и только
  // для источников, которые не синкались дольше суток (или ни разу).
  const autoSyncDone = useRef(false);
  useEffect(() => {
    if (!hydrated || autoSyncDone.current) return;
    if (typeof window === 'undefined' || !window.promtova?.app?.isElectron) return;
    autoSyncDone.current = true;
    const DAY = 24 * 3600 * 1000;
    const stale = usePromtovaStore
      .getState()
      .promptSources.filter(
        (s) => s.enabled && (!s.lastSyncAt || Date.now() - new Date(s.lastSyncAt).getTime() > DAY),
      );
    if (!stale.length) return;
    void usePromtovaStore
      .getState()
      .syncAllPromptSources()
      .then((r) => {
        if (r.added || r.updated) {
          useUIStore.getState().pushToast({
            type: 'success',
            message: `Коллекции GitHub обновлены: добавлено ${r.added}, обновлено ${r.updated}`,
          });
        }
      })
      .catch(() => undefined);
  }, [hydrated]);

  // До завершения гидрации не рендерим интерфейс, чтобы seed не перезатёр данные
  if (!hydrated) return <Splash />;

  return (
    <div className="app-shell flex h-screen w-screen gap-3 overflow-hidden p-3">
      <Sidebar />
      <PromptList />
      <Editor />

      <SettingsModal />
      <ExportModal />
      <FolderEditor />
      <MoveDialog />
      <ShortcutsModal />
      <ThemeEditorModal />
      <RenamePromptModal />
      <ConfirmDeleteFolderModal />
      <TagModal />
      <MergeModal />
      <LibraryModal />
      <SourcesModal />

      <ToastStack />
      <UpdateBanner />
      {nyfxEnabled && <SeasonalFx />}
      <NyRollbackBanner />
    </div>
  );
}
