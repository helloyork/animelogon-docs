# Writing in this repository

The website of [AnimeLogon](https://github.com/helloyork/AnimeLogon): its home page and its
documentation, built with Next.js 16 and Fumadocs 16. Most changes are to the pages in `content/docs`.

**If you are looking for an answer rather than changing the site,** read the pages themselves:
`content/docs/guide/**` for users and `content/docs/create/**` for authors of themes, components and
plug-ins. `*.en.mdx` is English and `*.zh.mdx` is Chinese; both say the same. They describe AnimeLogon's
`develop` branch, which may be ahead of the latest release: the program's
[changelog](https://github.com/helloyork/AnimeLogon/blob/develop/CHANGELOG.md) says which version has what,
and what is under "Unreleased" is in none yet.

**Chinese is the original and English the translation.** Chinese pages are served at `/docs/…`, English
ones at `/en/docs/…`. An address without a language follows the language the visitor chose, or else the
browser's.

## Commands

The project uses Yarn 4 through Corepack. Where the global `yarn` is 1.x, every command needs `corepack`.

```
corepack yarn install
corepack yarn dev                  # http://localhost:3000; -p <port> for another
corepack yarn check:translations   # pages not yet translated, and misnamed files
corepack yarn check:links          # links, anchors, pictures and files that lead nowhere
corepack yarn types:check
corepack yarn lint
corepack yarn build
```

Run all five checks before proposing a change. Look at the result with `yarn build` and `yarn start`:
some faults show only in a production build.

## Where a page goes

The documentation is in two blocks, switched with the dropdown at the top of the sidebar:

| Block | Folder | Readers | What is there |
|---|---|---|---|
| User guide | `guide/` | Everyone | Installing, themes, components, the lock screen, settings, plug-ins, reference |
| Creator guide | `create/` | Authors of themes, components and plug-ins | Tutorials, the Editor, theme formats, component and plug-in development |

- What is done in the main window (Themes, the theme page, Components, Settings) goes in `guide/`. What needs
  the Editor, code or packaging goes in `create/`. Each thing is written in one place; the other links to it.
- `/docs` has no page of its own and opens `/docs/guide` (`next.config.mjs`).
- **File and folder names are the address**: lower-case English, words joined by hyphens. The two languages
  of a page have the same name and differ in the suffix only.
- **Every file carries its language**: `.zh.mdx`, `.en.mdx`, `meta.zh.json`, `meta.en.json`.
- **`meta.*.json`** sets a folder's title and the order of its pages: `{ "title": "…", "pages": ["index", "a"] }`.
  `pages` must be the same in both languages; only `title` and the headings between groups (`"---Themes---"`)
  differ. `"...themes"` lists the folder's pages in place; `"themes"` shows a folder that folds. `"icon"` is a
  [Lucide](https://lucide.dev/icons) name. A new page that is not listed does not appear in the sidebar.
- **Frontmatter**: `title` is required; `description` is one sentence, shown under the title and searched.

The program opens `/docs/create/editor#tutorials` and `/en/docs/create/editor#tutorials`. Keep that page and
that anchor, or redirect them.

## Languages

- Write `.zh.mdx` first. Until `.en.mdx` exists, the English address shows the Chinese page with a note.
  English without Chinese is an error.
- The translation follows the Chinese: nothing added, nothing left out. A change to one is made in the other
  in the same commit.
- **Words of the interface are copied from the program, never translated by hand.** They are in AnimeLogon's
  `res/locales`: `zh-Hans.json` for the Chinese page, and the string of the **same key** in `en.json` for the
  English one. Chinese pages write them in 「」, English ones in bold.

## Links, pictures and components

- **Links between pages are relative file paths**, the same in both languages: `[Rotation](./rotation.mdx)`.
  They open the page in the reader's language. Do not write `/docs/…` or `/en/docs/…`.
- **A heading that is linked to has an English anchor**, the same in both languages:
  `## 轮播时段 [#rotation-periods]` and `## Rotation periods [#rotation-periods]`.
- **Pictures** are in `public/static/img/docs/<section>/`. One that shows words of the interface is taken once
  for each language: `x.zh.webp` and `x.en.webp`.
- **Available without an import**: `Callout`, `Cards`/`Card`, `Tabs`/`Tab`, `Steps`/`Step`,
  `Files`/`Folder`/`File`, and `LoopVideo`, a silent film that loops (`src/components/loop-video.tsx`). See
  [Fumadocs' components](https://fumadocs.dev/docs/ui/components). A new one goes in `src/components` and is
  registered in `src/components/mdx.tsx`.

## Style

The formal register of product documentation, in both languages; `create/editor/index`, `create/editor/timeline`
and `create/editor/physics` are the models.

- One statement to a sentence: the purpose or the condition first, then the action, then the result.
- The usual verbs of software documentation and the nouns of the interface. No chatting, no comparisons, no
  filler, no questions as headings.
- Parameters are described by what changes as the value grows, not by how it feels.
- Write what works now. No internal names, no plans, no limits or counts on the home page.

In Chinese, 「此」「该」「所选」 rather than 「它」「这个」, and:

| Not | But |
|---|---|
| 抠出人物 | 将人物分离为图层 |
| 选中……，点…… | 选择……，然后单击…… |
| 打开 / 关掉（开关） | 启用 / 停用、关闭 |
| 回到开头、到末尾 | 移至起始处、播放至末尾 |
| 让图层动起来 | 为图层创建动画 |
| 几缕头发、一条链 | 其他骨骼链 |
| 根部先被带动，末端跟上 | 运动由根部传递至末端，末端相对滞后 |
| 来回弹动 | 具有回弹效果 |
| 更快垂落、更轻盈 | 恢复下垂所需的时间缩短、摆动速度降低 |
| 缓慢开始，缓慢结束 | 缓入缓出 |
| 放在后面、夹在中间 | 叠放在……之下、位于……之间 |
| 改了以后、不用重启 | 更改后、无需重启 |
| 这类、照常、没有的话 | 此类、不受影响、若无 |

## What the pictures show

- Only wallpapers that may be shown: the Editor's three examples (Lake, Aurora, Snowy Forest, all CC0) and the
  landscape themes already on the site. No illustrations, games or anime without a licence for it.
- Where only the controls matter, the panel alone is shown (as in `create/editor/physics`).
- The author and licence of every photograph and film are recorded in [PHOTOS.md](PHOTOS.md).

## Tutorials (`create/tutorials`)

- For someone who opens the Editor for the first time: each step says where, what to set it to, and what is
  seen afterwards. Parameters that are not needed are left to the pages in `editor/`.
- Every tutorial was carried out in the program from start to finish, and its values and pictures come from
  that. Repeat this when a step changes.
- It opens with a `<LoopVideo>` of the result. Files to practise on are in `public/static/files/tutorials`,
  made of CC0 photographs only.

## Component development (`create/components`)

- `scripts/extract-components.py` writes every whole component on these pages to a folder, to be checked with
  AnimeLogon's `component_check`. Run it after changing code there.
- `scripts/to-format2.py` makes `skills/animelogon-components/reference/format-2.md` of the AnimeLogon repository
  from the English pages. Run it after changing them, and propose the result there.

- The code examples on these pages are under the [MIT License](LICENSE-MIT), the rest of the repository under the
  [MPL 2.0](LICENSE). Do not add code or text under a licence that does not allow this.

## The download page

- `src/app/[lang]/(home)/download`, `src/components/download`. The version, its date and its size are read from
  AnimeLogon's latest release on GitHub (`src/lib/release.ts`) and need no change here for a release.
- Its wall of lock screens is in `public/static/img/download`: three files each, as on the home page, 854 pixels
  wide. The rules for what the home page shows hold here too.

## The home page

- The words are in `src/lib/site-text.ts`, the parts in `src/components/home`, the pictures in
  `public/static/img/home`.
- It is laid out as a picture book: white pages, large black type, square corners, and pictures that reach the
  edges. The home page and the download page are light in both themes.
- **The first screen must show that the wallpaper moves**: waves in the letters of the name, and a lock screen
  from edge to edge.
- **Every wallpaper in the lock screens, the window and behind the components is a photograph or footage**:
  photographs under CC0 or in the public domain; footage also under the free licences of Pexels and Mixkit, shown
  inside a lock screen or the name only and never offered as a theme to download.
- Lock screens, components and windows are drawn by AnimeLogon itself, not put together by hand. The components
  (`part-*.webp`) are drawn on a transparent ground and laid over the film. A changed picture gets a new file
  name, as browsers keep the old one.
- Each film has three files: `.av1.mp4` (1080p), `.mp4` (H.264, 720p) and `.webp` (the first frame). They are
  silent, and no larger than 4 MB each. `Film` (`film.tsx`) fetches one only when it is about to be seen.
- The large Chinese headings are set in a font file with only their own characters (`src/fonts`, see
  `(home)/layout.tsx`). Changing such a heading needs a new file.
