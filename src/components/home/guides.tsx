import Link from 'next/link';
import { type Locale, localizedPath } from '@/lib/i18n';
import { createRoute, guideRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';
import s from './home.module.css';

/** The two blocks of the documentation, each with the pages most readers start from. */
export function Guides({ locale }: { locale: Locale }) {
  const text = siteText[locale];
  const blocks = [
    {
      title: text.guide,
      route: guideRoute,
      pages: { install: text.install, 'first-theme': text.firstTheme, 'themes/import': text.import, 'reference/troubleshooting': text.troubleshooting },
    },
    {
      title: text.create,
      route: createRoute,
      pages: { 'editor/projects': text.projects, 'components/quick-start': text.quickStart, 'components/examples': text.examples, plugins: text.plugins },
    },
  ];

  return (
    <section className={`${s.section} ${s.guides}`}>
      {blocks.map((block) => (
        <div key={block.route} className={s.guide}>
          <h2>
            <Link href={localizedPath(block.route, locale)} className={s.arrowLink}>
              {block.title}
            </Link>
          </h2>
          <ul>
            {Object.entries(block.pages).map(([page, title]) => (
              <li key={page}>
                <Link href={localizedPath(`${block.route}/${page}`, locale)}>{title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
