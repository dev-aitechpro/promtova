// Сборка встроенного бандла публичных коллекций GitHub для desktop-релиза.
//
// Источник — локальная база приложения (%APPDATA%\Promtova\promtova-state.json).
// В бандл попадают ТОЛЬКО промты папки «Коллекции GitHub» и реестр источников
// коллекций: личные промты и личные папки пользователя не включаются.
//
// Запуск: node scripts/build-collections-bundle.cjs [--source <path>] [--out <path>]
// Результат: electron/data/collections.v1.json.br (Brotli, качество 11).

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const esbuild = require('esbuild');

const COLLECTIONS_FOLDER = 'Коллекции GitHub';
const BUNDLE_VERSION = 1;

const args = process.argv.slice(2);
const argValue = (name) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
};

const sourcePath =
  argValue('--source') ||
  path.join(process.env.APPDATA || '', 'Promtova', 'promtova-state.json');
const outPath =
  argValue('--out') ||
  path.join(__dirname, '..', 'electron', 'data', `collections.v${BUNDLE_VERSION}.json.br`);

const raw = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
const persisted = raw && typeof raw === 'object' && 'promtova-state' in raw ? raw['promtova-state'] : raw;
const state = persisted && persisted.state ? persisted.state : persisted;
if (!state || !Array.isArray(state.prompts)) {
  throw new Error(`В файле не найдено состояние базы: ${sourcePath}`);
}

const prompts = state.prompts.filter((p) => p && p.folder === COLLECTIONS_FOLDER);
if (!prompts.length) {
  throw new Error(`В базе нет промтов в папке «${COLLECTIONS_FOLDER}»`);
}
if (!Array.isArray(state.promptSources) || !state.promptSources.length) {
  throw new Error('В базе не найден реестр источников коллекций');
}

const seenKeys = new Set();
const seenIds = new Set();
for (const p of prompts) {
  if (!p.id || !p.source || !p.source.sourceId || !p.source.externalId) {
    throw new Error(`Промт коллекции без source/externalId: ${p && p.id}`);
  }
  const key = `${p.source.sourceId}\u0000${p.source.externalId}`;
  if (seenKeys.has(key)) throw new Error(`Дубликат ключа источника: ${key}`);
  seenKeys.add(key);
  if (seenIds.has(p.id)) throw new Error(`Дубликат id промта: ${p.id}`);
  seenIds.add(p.id);
}

const folder = state.folders?.find((f) => f && f.name === COLLECTIONS_FOLDER) || {
  id: 'folder-github-collections',
  name: COLLECTIONS_FOLDER,
  parent: null,
  children: [],
  icon: 'Globe',
  color: '#FF6B35',
  order: 4,
};

// Дефолтные папки и демо-промты для чистой установки берём из seedData.ts,
// транспилируя его через esbuild (только type-импорт — бандлить не нужно).
const seedSource = fs.readFileSync(path.join(__dirname, '..', 'src', 'store', 'seedData.ts'), 'utf8');
const seedCode = esbuild.transformSync(seedSource, {
  loader: 'ts',
  format: 'cjs',
  target: 'node18',
}).code;
const seedModule = { exports: {} };
new Function('module', 'exports', 'require', seedCode)(seedModule, seedModule.exports, require);
const seedPrompts = seedModule.exports.seedPrompts || [];
const seedFolders = seedModule.exports.seedFolders || [];

const bundle = {
  version: BUNDLE_VERSION,
  folder,
  sources: state.promptSources,
  prompts,
  // Только для чистой установки (нет promtova-state.json): не подмешивается
  // к существующим базам пользователей.
  fresh: { prompts: seedPrompts, folders: seedFolders },
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
const json = JSON.stringify(bundle);
const compressed = zlib.brotliCompressSync(Buffer.from(json, 'utf8'), {
  params: {
    [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
    [zlib.constants.BROTLI_PARAM_SIZE_HINT]: Buffer.byteLength(json),
  },
});
fs.writeFileSync(outPath, compressed);

console.log(
  JSON.stringify(
    {
      out: outPath,
      prompts: prompts.length,
      sources: state.promptSources.length,
      jsonMB: Number((Buffer.byteLength(json) / 1048576).toFixed(2)),
      brMB: Number((compressed.length / 1048576).toFixed(2)),
    },
    null,
    2,
  ),
);
