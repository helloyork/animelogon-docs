'use client';

import { type ReactNode, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { type Framework, FrameworkProvider } from 'fumadocs-core/framework';
import { RootProvider } from 'fumadocs-ui/provider/base';
import {
  type Locale,
  htmlLang,
  i18n as i18nConfig,
  i18nUI,
  isLocale,
  localizedPath,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
} from '@/lib/i18n';

function localizedPathname(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);

  if (isLocale(segments[0])) {
    segments.shift();
  }

  const path = segments.length > 0 ? `/${segments.join('/')}` : '/';
  return localizedPath(path, targetLocale);
}

/**
 * The page's address as the reader sees it. Chinese pages are generated under `/zh/…` and served at
 * the address without it, so while a page is generated Next.js reports a path no link in the sidebar
 * has. The sidebar would then not know which of the two blocks the page is in, and be drawn anew
 * once the page runs in the browser.
 */
function usePublicPathname(): string {
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  return locale === i18nConfig.defaultLanguage ? localizedPathname(pathname, locale) : pathname;
}

export function I18nRootProvider(props: { children: ReactNode; locale: Locale }) {
  const { children, locale } = props;
  const pathname = usePublicPathname();

  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);

  const i18n = useMemo(
    () => ({
      ...i18nUI.provider(locale),
      onLocaleChange: (value: string) => {
        if (!isLocale(value)) return;
        // Record the choice before navigating. The proxy falls back to
        // Accept-Language only when this cookie is missing, so without it a
        // browser set to English would be redirected off the Chinese pages
        // again the instant this navigation landed.
        document.cookie = `${LOCALE_COOKIE}=${value};path=/;max-age=${LOCALE_COOKIE_MAX_AGE};samesite=lax`;
        window.location.assign(localizedPathname(pathname, value));
      },
    }),
    [locale, pathname],
  );

  return (
    <FrameworkProvider
      usePathname={usePublicPathname}
      useRouter={useRouter}
      useParams={useParams}
      Link={Link as Framework['Link']}
      Image={Image as Framework['Image']}
    >
      <RootProvider i18n={i18n}>{children}</RootProvider>
    </FrameworkProvider>
  );
}
