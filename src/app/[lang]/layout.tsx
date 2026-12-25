import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { i18n, htmlLang, isLocale } from '@/lib/i18n';
import { I18nRootProvider } from '@/components/i18n-root-provider';
import { appName, siteIconPath, siteUrl } from '@/lib/shared';
import { siteText } from '@/lib/site-text';
import '../global.css';

const inter = Inter({
  subsets: ['latin'],
});

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : i18n.defaultLanguage;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: siteText[locale].fullName,
      template: `%s | ${appName}`,
    },
    description: siteText[locale].description,
    applicationName: appName,
    icons: {
      icon: [{ url: siteIconPath, type: 'image/x-icon' }],
      shortcut: siteIconPath,
    },
  };
}

/**
 * The document shell lives here, under `[lang]`, rather than in an `app/layout`
 * above it: `<html lang>` has to state the language of the page it wraps, and a
 * layout above the dynamic segment is never told which language that is.
 *
 * Everything outside `[lang]` is a route handler (the search API, `/llms.txt`),
 * which returns its own response without a document shell.
 */
export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]} className={inter.className} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <I18nRootProvider locale={lang}>{children}</I18nRootProvider>
      </body>
    </html>
  );
}
