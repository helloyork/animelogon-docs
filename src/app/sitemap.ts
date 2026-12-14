import type { MetadataRoute } from 'next';
import { i18n, localizedPath } from '@/lib/i18n';
import { languageAlternates } from '@/lib/metadata';
import { downloadRoute, siteUrl } from '@/lib/shared';
import { source } from '@/lib/source';

/** Every page, in both languages, each naming the other. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', downloadRoute, ...source.getPages(i18n.defaultLanguage).map((page) => page.url)];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, url]) => [lang, siteUrl + url]),
    );
    return i18n.languages.map((lang) => ({ url: siteUrl + localizedPath(path, lang), alternates: { languages } }));
  });
}
