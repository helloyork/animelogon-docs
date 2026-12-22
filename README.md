# AnimeLogon website and documentation

The website of [AnimeLogon](https://github.com/helloyork/AnimeLogon), a live lock screen for
Windows 10 and Windows 11: its home page and its documentation, built with Next.js and
[Fumadocs](https://fumadocs.dev). It is made to be served at https://animelogon.com.

The documentation is written in Chinese and translated into English. Chinese pages are served
at `/docs/…` and English ones at `/en/docs/…`; an address with no language prefix follows the
language the visitor picked, or else their browser's.

## Reading the documentation here

The pages are Markdown files that can be read on GitHub, also by AI assistants:

| For | English | 中文 |
| --- | --- | --- |
| Users | [`content/docs/guide`](content/docs/guide) (`*.en.mdx`) | [`content/docs/guide`](content/docs/guide)（`*.zh.mdx`） |
| Authors of themes, components and plug-ins | [`content/docs/create`](content/docs/create) (`*.en.mdx`) | [`content/docs/create`](content/docs/create)（`*.zh.mdx`） |

They describe AnimeLogon's `develop` branch, which may be ahead of the latest release. The
[changelog](https://github.com/helloyork/AnimeLogon/blob/develop/CHANGELOG.md) says which version has what.

## Running it

The project uses Yarn 4 through Corepack:

```
corepack yarn install
corepack yarn dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `corepack yarn build` | Production build |
| `corepack yarn types:check` | Type-checks the app and the generated content types |
| `corepack yarn lint` | ESLint |
| `corepack yarn check:translations` | Lists pages not yet translated into English, and misnamed files |
| `corepack yarn check:links` | Lists links, anchors and pictures that lead nowhere |

## Layout

| Path | What is there |
| --- | --- |
| `content/docs` | The pages, in two blocks, `guide` for users and `create` for authors: `<name>.zh.mdx` and its translation `<name>.en.mdx`, ordered by `meta.zh.json` / `meta.en.json` |
| `public/static/img` | Images and films the pages use |
| `public/static/files` | Files the tutorials offer to download |
| [PHOTOS.md](PHOTOS.md) | Who took the photographs and films, and their licenses |
| `src/app/[lang]` | The home page, the download page and the docs layout, per language |
| `src/app/api/search` | The search index, with a tokenizer for Chinese |
| `src/app/llms*` | Each page as Markdown, for "copy as Markdown" and LLM readers |
| `src/lib/i18n.ts` | Languages, and which one is the default |
| `src/lib/site-text.ts` | The words of the site's own frame in each language |
| `src/proxy.ts` | Picks the language for an address without a prefix |

How to write and translate pages is in [AGENTS.md](AGENTS.md).

## Suggesting a change

Report a mistake in the documentation under [Issues](https://github.com/helloyork/animelogon-docs/issues), or
propose the correction as a pull request, to both languages where you can. Questions and problems with the
program itself belong in [AnimeLogon's issues](https://github.com/helloyork/AnimeLogon/issues).

Contributions are licensed under the MPL 2.0. Contributions to `content/docs/create/components` are also
licensed under the MIT License, as the English pages there are copied to the component skill in AnimeLogon's
repository, which is under that license.

## License

Mozilla Public License 2.0 © 2026 Nomen (helloyork). See [LICENSE](LICENSE). The following notice applies to
every file in this repository, except for the parts listed below:

> This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL
> was not distributed with this file, You can obtain one at https://mozilla.org/MPL/2.0/.

| Part | License |
| --- | --- |
| The code examples in `content/docs/create/components` | [MIT](LICENSE-MIT) |
| The photographs and footage in the pictures and films, and the files in `public/static/files` made from photographs | Those of their sources: CC0 1.0, public domain, the Pexels License or the Mixkit License; see [PHOTOS.md](PHOTOS.md) |
| The typeface of the headings, Noto Sans SC, in `src/fonts` | [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/) |
| The AnimeLogon logo: `public/animelogon.ico`, `public/favicon.ico` and `public/static/img/animelogon.svg` | All rights reserved; see [Name and logo](https://github.com/helloyork/AnimeLogon/blob/develop/documentation/licenses.md#name-and-logo) for the permitted uses |

Components made from the examples are not required to use the MPL.
