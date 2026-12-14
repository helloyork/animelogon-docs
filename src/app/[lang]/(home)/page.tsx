import type { Metadata } from 'next';
import { AppWindow } from '@/components/home/app-window';
import { ComponentTiles } from '@/components/home/component-tiles';
import { Footer } from '@/components/home/footer';
import { Guides } from '@/components/home/guides';
import { Hero } from '@/components/home/hero';
import s from '@/components/home/home.module.css';
import { Section } from '@/components/home/section';
import { type Locale, localizedPath } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { createRoute, guideRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';

export async function generateMetadata(props: PageProps<'/[lang]'>): Promise<Metadata> {
  const locale = (await props.params).lang as Locale;
  return pageMetadata('/', locale, { description: siteText[locale].description });
}

/**
 * The homepage: what AnimeLogon is, with lock screens whose wallpapers move, over a painted dusk
 * landscape; then the themes, the components, the Editor, and the two blocks of the documentation.
 * Every wallpaper shown is footage or a photograph (PHOTOS.md), and every lock screen, component and
 * window was drawn by AnimeLogon.
 */
export default async function HomePage(props: PageProps<'/[lang]'>) {
  const { lang } = await props.params;
  const locale = lang as Locale;
  const text = siteText[locale];
  const guide = (path: string) => localizedPath(`${guideRoute}/${path}`, locale);
  const create = (path: string) => localizedPath(`${createRoute}/${path}`, locale);

  return (
    // The home layout already gives the page its <main>.
    <div className={s.page}>
      <Hero locale={locale} />

      <Section title={text.themes} body={text.themesBody} links={[{ text: text.themesLink, href: guide('themes') }]}>
        <div className={s.windowFrame}>
          <AppWindow locale={locale} picture="themes" alt={text.themeLibrary} />
        </div>
      </Section>

      <Section
        title={text.components}
        body={text.componentsBody}
        links={[
          { text: text.builtIn, href: guide('components/built-in') },
          { text: text.componentDevelopment, href: create('components') },
        ]}
      >
        <ComponentTiles locale={locale} />
      </Section>

      <Section title="Editor" body={text.editorBody} links={[{ text: text.editorLink, href: create('editor') }]}>
        <div className={s.windowFrame}>
          <AppWindow locale={locale} picture="editor" alt={text.editorPicture} />
        </div>
      </Section>

      <Guides locale={locale} />
      <Footer locale={locale} />
    </div>
  );
}
