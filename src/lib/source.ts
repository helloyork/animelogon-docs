import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { docsContentRoute, docsRoute } from './shared';
import { i18n, type Locale } from './i18n';

// See https://fumadocs.dev/docs/headless/source-api
export const source = loader({
  baseUrl: docsRoute,
  i18n,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export type DocsPage = (typeof source)['$inferPage'];

export function getPageMarkdownUrl(page: DocsPage) {
  const segments = page.locale
    ? [page.locale, ...page.slugs, 'content.md']
    : [...page.slugs, 'content.md'];

  return {
    segments,
    url: `${docsContentRoute}/${segments.join('/')}`,
  };
}

export async function getLLMText(page: DocsPage) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title} (${page.url})

${processed}`;
}

/**
 * Whether a page is genuinely written in a language, rather than standing in
 * for a missing translation.
 *
 * Asking the loader for a page in a language it has not been translated into
 * returns the Chinese one instead of nothing (Chinese is the fallback). The
 * page's `path` names the file it was built from, so it settles the question no
 * matter what the loader returned.
 */
export function isWrittenIn(page: { path: string } | undefined, locale: Locale): boolean {
  return page?.path.endsWith(`.${locale}.mdx`) ?? false;
}
