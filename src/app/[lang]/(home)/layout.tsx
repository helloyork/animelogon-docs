import { HomeLayout } from 'fumadocs-ui/layouts/home';
import s from '@/components/home/home.module.css';
import { baseOptions } from '@/lib/layout.shared';
import { type Locale, localizedPath } from '@/lib/i18n';
import { docsRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';

/**
 * The homepage is dark whatever theme the reader has chosen for the documentation: it stands on a
 * landscape at dusk. The header lies over that landscape until the page is scrolled.
 */
export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  const locale = lang as Locale;
  const base = baseOptions(locale);
  const text = siteText[locale];

  return (
    <HomeLayout
      {...base}
      className={`dark ${s.home}`}
      nav={{ ...base.nav, transparentMode: 'top' }}
      themeSwitch={{ enabled: false }}
      links={[{ text: text.docs, url: localizedPath(docsRoute, locale), active: 'nested-url' }]}
    >
      {children}
    </HomeLayout>
  );
}
