// Lists where the English translation is behind the Chinese original.
//
// Every page is `<name>.zh.mdx`, translated as `<name>.en.mdx` beside it, and
// every folder that orders its pages has `meta.zh.json` and `meta.en.json`.
// This walks content/docs and reports:
//
// - pages and meta files with no English translation yet (fine while a page is
//   being written; the site shows the Chinese original under the English
//   address in the meantime),
// - English files with no Chinese original (an error: Chinese is the source),
// - files whose name carries no language (an error: every file names its own),
// - meta files whose two languages list different pages (an error: the two
//   sidebars would disagree).
//
// Exits 1 on any error. With `--strict`, a missing translation is an error too.
//
//   node scripts/check-translations.mjs [--strict]

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE = 'zh';
const TRANSLATION = 'en';
const strict = process.argv.includes('--strict');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'docs');

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

/** `a/b.zh.mdx` → { key: 'a/b.mdx', lang: 'zh' }; a name with no language → lang undefined. */
function parse(file) {
  const rel = path.relative(root, file).replaceAll('\\', '/');
  const match = /^(.*)\.([a-z]{2})\.(mdx|md|json)$/.exec(rel);
  if (!match) return { rel, key: rel, lang: undefined };
  return { rel, key: `${match[1]}.${match[3]}`, lang: match[2] };
}

const files = walk(root)
  .filter((file) => /\.(mdx|md|json)$/.test(file))
  .map(parse);

const byKey = new Map();
const errors = [];
const missing = [];

for (const file of files) {
  if (file.lang !== SOURCE && file.lang !== TRANSLATION) {
    errors.push(`${file.rel}: the name carries no language; call it <name>.${SOURCE}.<ext> (and translate it as <name>.${TRANSLATION}.<ext>)`);
    continue;
  }
  const entry = byKey.get(file.key) ?? {};
  entry[file.lang] = file.rel;
  byKey.set(file.key, entry);
}

for (const [key, entry] of [...byKey].sort(([a], [b]) => a.localeCompare(b))) {
  if (!entry[SOURCE]) {
    errors.push(`${entry[TRANSLATION]}: an English file with no Chinese original`);
    continue;
  }
  if (!entry[TRANSLATION]) {
    missing.push(entry[SOURCE]);
    continue;
  }
  if (key.endsWith('.json')) {
    // A `---Heading---` between the pages is words, and so differs; that there is one, and where, does not.
    const pages = (rel) =>
      JSON.stringify(
        JSON.parse(readFileSync(path.join(root, rel), 'utf8')).pages?.map((page) =>
          page.replace(/^---.*---$/, '---'),
        ) ?? null,
      );
    if (pages(entry[SOURCE]) !== pages(entry[TRANSLATION])) {
      errors.push(`${entry[TRANSLATION]}: "pages" differs from ${entry[SOURCE]}`);
    }
  }
}

if (missing.length) {
  console.log(`Not translated into English yet (${missing.length}):`);
  for (const rel of missing) console.log(`  ${rel}`);
}
if (errors.length) {
  console.log(`Errors (${errors.length}):`);
  for (const line of errors) console.log(`  ${line}`);
}
if (!missing.length && !errors.length) {
  console.log('Every page and meta file has both languages.');
}

process.exit(errors.length || (strict && missing.length) ? 1 : 0);
