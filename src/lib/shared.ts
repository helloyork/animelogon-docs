export const appName = 'AnimeLogon';

/** Where the site is served. The program opens `/docs/create/editor#tutorials` here, and under `/en`. */
export const siteUrl = 'https://animelogon.com';

/** The product's source repository, linked from the nav. */
export const productRepoUrl = 'https://github.com/helloyork/AnimeLogon';

/** A page's source in this site's own repository, followed by its path under `content/docs`. */
export const pageSourceUrl = 'https://github.com/helloyork/animelogon-docs/blob/main/content/docs';

/** Where the releases are mirrored, for readers who cannot reach GitHub. */
export const mirrorUrl = 'https://gitcode.com/nominaawa/AnimeLogon/releases';

/** What changed in each version, in the reader's language. */
export const changelogUrl = {
  zh: `${productRepoUrl}/blob/master/CHANGELOG.zh-CN.md`,
  en: `${productRepoUrl}/blob/master/CHANGELOG.md`,
};

/** Public URL for the favicon (see `public/animelogon.ico`). */
export const siteIconPath = '/animelogon.ico';

/** The brand mark drawn in the nav and on the home page. */
export const siteLogoPath = '/static/img/animelogon.svg';

export const downloadRoute = '/download';

export const docsRoute = '/docs';

/** The first pages of the documentation's two blocks, which the sidebar's dropdown switches between. */
export const guideRoute = `${docsRoute}/guide`;
export const createRoute = `${docsRoute}/create`;

/** Where each page's Markdown is served, for "copy as Markdown" and LLM readers. */
export const docsContentRoute = '/llms.mdx/docs';
