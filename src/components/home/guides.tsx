import Link from 'next/link';
import { type Locale, localizedPath } from '@/lib/i18n';
import { createRoute, downloadRoute, guideRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';
import s from './home.module.css';

/** The two blocks of the documentation, each with the pages most readers start from, and the download. */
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
      pages: { 'tutorials/moving-landscape': text.movingLandscape, 'editor/projects': text.projects, 'components/quick-start': text.quickStart, 'components/examples': text.examples },
    },
  ];

  return (
    <section className={s.guides}>
      {blocks.map((block) => (
        <div key={block.route}>
          <h2>
            <Link href={localizedPath(block.route, locale)}>{block.title}</Link>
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
      <div>
        <h2>{text.download}</h2>
        {text.requirements.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <Link href={localizedPath(downloadRoute, locale)} className={`${s.button} ${s.primary}`}>
          {text.downloadPage.button}
        </Link>
      </div>
    </section>
  );
}
