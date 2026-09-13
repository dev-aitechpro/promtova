# Graph Report - .  (2026-09-13)

## Corpus Check
- Corpus is ~41 793 words - fits in a single context window. You may not need a graph.

## Summary
- 283 nodes · 748 edges · 8 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: imports: 206 · contains: 201 · MODIFIES: 152 · imports_from: 130 · ON_BRANCH: 27 · PARENT_OF: 25 · calls: 7


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 57 · Candidates: 76
- Excluded: 7 untracked · 28274 ignored · 0 sensitive · 2 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `55b03d0`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `useUIStore` - 18 edges
2. `usePromtovaStore` - 17 edges
3. `Prompt` - 15 edges
4. `Folder` - 9 edges
5. `folderNameById()` - 8 edges
6. `extractVariables()` - 8 edges
7. `getPromptText()` - 7 edges
8. `useThemeStore` - 6 edges
9. `getSiblings()` - 6 edges
10. `substituteVariables()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `90a75cb docs: README с описанием v1.1.0, обновлён PROJECT_ANALYSIS, граф знаний пересобран` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 3 → community 4_
- `93ca1b9 baseline: исходное состояние проекта перед доработкой по ТЗ v2` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 7 → community 4_
- `93ca1b9 baseline: исходное состояние проекта перед доработкой по ТЗ v2` --PARENT_OF--> `ccd1a0d Доработка по ТЗ v2: иерархия папок, шаблонный режим, импорт с объединением, хоткеи`  [EXTRACTED]
  git → git  _Bridges community 7 → community 1_
- `ccd1a0d Доработка по ТЗ v2: иерархия папок, шаблонный режим, импорт с объединением, хоткеи` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 1 → community 4_
- `ccd1a0d Доработка по ТЗ v2: иерархия папок, шаблонный режим, импорт с объединением, хоткеи` --PARENT_OF--> `90a75cb docs: README с описанием v1.1.0, обновлён PROJECT_ANALYSIS, граф знаний пересобран`  [EXTRACTED]
  git → git  _Bridges community 1 → community 3_

## Communities

### Community 0 - "Community 0"
Cohesion: 0.07
Nodes (33): ACTIONS, CustomTheme, EditorMode, Folder, MergeAction, Prompt, PromptId, SortKey (+25 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (10): ccd1a0d Доработка по ТЗ v2: иерархия папок, шаблонный режим, импорт с объединением, хоткеи, useGlobalHotkeys(), useStoresHydrated(), ConfirmDeleteFolderModal(), plural(), applyTheme(), usePromtovaStore, useThemeStore (+2 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (15): CustomTheme, IconButton(), copyToClipboard(), promptTextForCopy(), countChars(), countWords(), extractVariables(), formatRelative() (+7 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (20): master, 90a75cb docs: README с описанием v1.1.0, обновлён PROJECT_ANALYSIS, граф знаний пересобран, adf1a49 v1.2.0: нативный десктоп (electron-store, electron-updater, setup.exe) + UI автообновления и иконка, 8873ff5 Граф знаний: включён нативный десктоп-слой (251 узел, 602 ребра), 90a75cb docs: README с описанием v1.1.0, обновлён PROJECT_ANALYSIS, граф знаний пересобран, adf1a49 v1.2.0: нативный десктоп (electron-store, electron-updater, setup.exe) + UI автообновления и иконка, ccd1a0d Доработка по ТЗ v2: иерархия папок, шаблонный режим, импорт с объединением, хоткеи, UpdaterApi (+12 more)

### Community 4 - "Community 4"
Cohesion: 0.12
Nodes (23): main, 0453d9a v1.2.3: динамическая версия из app.getVersion(), 154e4ff v1.2.5: выбор существующих тегов без ручного ввода, 1808cfd Update community-prompts.json, 24aef7f v1.2.1: обновление базы промтов из репозитория, 2ccb3bb Соцссылки автора: кликабельные Telegram и boosty через shell.openExternal, 2f1d1f4 база промтов: папки DeepSeek (Chat/Unlocking), WebDev Разработка + 9 промтов, 3b30edd база промтов: добавлена папка «Build с 0 до результата (Gide graphify)» + 9 промтов (+15 more)

### Community 5 - "Community 5"
Cohesion: 0.10
Nodes (21): Props, ExportData, EXPORT_FILTERS, IMPORT_FILTERS, isElectron(), openTextFile(), PickedFile, saveTextFile() (+13 more)

### Community 6 - "Community 6"
Cohesion: 0.14
Nodes (13): CatalogFetchResult, NativeAppApi, NativeCatalogApi, NativeFileApi, NativeFileFilter, NativeStoresApi, OpenDialogOptions, PromtovaApi (+5 more)

### Community 7 - "Community 7"
Cohesion: 0.31
Nodes (4): 93ca1b9 baseline: исходное состояние проекта перед доработкой по ТЗ v2, 93ca1b9 baseline: исходное состояние проекта перед доработкой по ТЗ v2, __dirname, __filename

## Knowledge Gaps
- **43 isolated node(s):** `Props`, `ACTIONS`, `UpdaterState`, `UpdaterApi`, `memory` (+38 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useUIStore` connect `Community 1` to `Community 2`, `Community 5`, `Community 4`, `Community 0`, `Community 3`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `usePromtovaStore` connect `Community 1` to `Community 2`, `Community 5`, `Community 4`, `Community 0`, `Community 3`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `Prompt` connect `Community 0` to `Community 2`, `Community 5`, `Community 1`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **What connects `Props`, `ACTIONS`, `UpdaterState` to the rest of the system?**
  _43 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.07315233785822021 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.06745098039215686 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07632850241545894 - nodes in this community are weakly interconnected._