// Finds the links of the documentation that lead nowhere.
//
// For every page under content/docs, in both languages, this reports:
//
// - a relative link (`./x.mdx`, `../y/z.mdx`) to a page that does not exist,
// - an anchor (`#id`, `./x.mdx#id`) that no heading of the target page, in the
//   same language, carries as `[#id]`,
// - a picture or download (`/static/…`, in Markdown, as `<img>` or as `<a>`) or a film (`<LoopVideo>`) that is not in `public`,
// - a link written as an address of this site (`/docs/…`) rather than as a file,
//   which would leave the reader's language.
//
// Headings with no `[#id]` get an id made of their words, which differs between
// the languages, so only explicit ids count.
//
// Exits 1 when it finds any.
//
//   node scripts/check-links.mjs

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.join(repo, 'content', 'docs');

const pages = readdirSync(root, { recursive: true })
  .map((name) => name.replaceAll('\\', '/'))
  .filter((name) => name.endsWith('.mdx'));

/** The page without its code blocks and inline code, whose brackets are not links. */
const textOf = new Map(
  pages.map((name) => [
    name,
    readFileSync(path.join(root, name), 'utf8')
      .replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, '')
      .replace(/`[^`\n]+`/g, (code) => code.replace(/[[\]()]/g, ' ')),
  ]),
);
const idsOf = new Map(
  [...textOf].map(([name, text]) => [
    name,
    new Set([...text.matchAll(/^#{1,6} .*\[#([^\]]+)\]\s*$/gm)].map((match) => match[1])),
  ]),
);

const problems = [];
for (const [name, text] of textOf) {
  const lang = /\.([a-z]{2})\.mdx$/.exec(name)[1];
  const targets = [...text.matchAll(/\]\(([^)\s]+)\)/g), ...text.matchAll(/<(?:img\s[^>]*?src|a\s[^>]*?href)="([^"]+)"/g),
    ...[...text.matchAll(/<LoopVideo\s[^>]*?src="([^"]+)"/g)].flatMap(([, src]) => ['.av1.mp4', '.mp4', '.webp'].map((end) => ['', src + end]))];
  for (const [, target] of targets) {
    if (/^[a-z]+:/.test(target)) continue;
    if (target.startsWith('/static/')) {
      if (!existsSync(path.join(repo, 'public', target))) problems.push(`${name}: no such picture: ${target}`);
      continue;
    }
    const [file, id] = target.split('#');
    if (file.startsWith('/')) {
      problems.push(`${name}: write the link as a relative file: ${target}`);
      continue;
    }
    const page = file
      ? path.posix.join(path.posix.dirname(name), file).replace(/\.mdx$/, `.${lang}.mdx`)
      : name;
    if (!textOf.has(page)) problems.push(`${name}: no such page: ${target}`);
    else if (id && !idsOf.get(page).has(id)) problems.push(`${name}: no such heading: ${target}`);
  }
}

for (const line of problems) console.log(line);
console.log(`${pages.length} pages, ${problems.length} broken links.`);
process.exit(problems.length ? 1 : 0);
