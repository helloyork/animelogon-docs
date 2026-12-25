import type { Metadata } from 'next';
import { i18n, htmlLang, type Locale, localizedPath } from './i18n';
import { appName } from './shared';
import { siteText } from './site-text';

/** A page's address in each language, for `<link rel="alternate" hreflang>` and the sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(i18n.languages.map((lang) => [htmlLang[lang], localizedPath(path, lang)])),
    // The address without a language opens in the visitor's own (see `proxy.ts`).
    'x-default': localizedPath(path, i18n.defaultLanguage),
  };
}

/**
 * What a search engine and a link's preview card are told of a page: its own address, the same page in
 * the other language, and a lock screen to show. `path` is the page's address without a language, and
 * addresses are completed with the site's (`metadataBase` in `app/[lang]/layout.tsx`).
 */
export function pageMetadata(path: string, locale: Locale, words: { title?: string; description?: string }): Metadata {
  const url = localizedPath(path, locale);
  const image = { url: `/static/img/share-${locale}.jpg`, width: 1200, height: 630 };
  return {
    ...words,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      siteName: appName,
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      url,
      title: words.title ?? siteText[locale].fullName,
      description: words.description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', images: [image.url] },
  };
}
