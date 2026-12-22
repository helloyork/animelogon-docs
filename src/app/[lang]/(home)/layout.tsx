import { Archivo } from 'next/font/google';
import localFont from 'next/font/local';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import s from '@/components/home/home.module.css';
import { baseOptions } from '@/lib/layout.shared';
import { type Locale, localizedPath } from '@/lib/i18n';
import { docsRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });

/**
 * Noto Sans SC Black (SIL Open Font License 1.1) with the characters of the large headings only. A heading with
 * others needs a new file: `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@900&text=<characters>`.
 */
const headings = localFont({
  src: '../../../fonts/noto-sans-sc-900-headings.woff2',
  weight: '900',
  variable: '--font-headings',
  adjustFontFallback: false,
});

/** The homepage and the download page are light whatever theme the reader has chosen for the documentation. */
export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  const locale = lang as Locale;
  const base = baseOptions(locale);
  const text = siteText[locale];

  return (
    <HomeLayout
      {...base}
      className={`${archivo.variable} ${headings.variable} ${s.home}`}
      themeSwitch={{ enabled: false }}
      links={[{ text: text.docs, url: localizedPath(docsRoute, locale), active: 'nested-url' }]}
    >
      {children}
    </HomeLayout>
  );
}
