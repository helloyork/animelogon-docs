import { type Locale, localizedPath } from '@/lib/i18n';
import { changelogUrl, downloadRoute, productRepoUrl } from '@/lib/shared';
import { siteText } from '@/lib/site-text';
import s from './home.module.css';

/** The end of the homepage: what AnimeLogon runs on, and the project's own pages. */
export function Footer({ locale }: { locale: Locale }) {
  const text = siteText[locale];
  const file = (name: string) => `${productRepoUrl}/blob/master/${name}`;
  const links = [
    [text.download, localizedPath(downloadRoute, locale)],
    [text.changelog, changelogUrl[locale]],
    [text.license, file('LICENSE')],
    [text.security, file('SECURITY.md')],
  ];

  return (
    <footer className={s.footer}>
      <p>{text.requirements}</p>
      <ul>
        {links.map(([title, href]) => (
          <li key={href}>
            <a href={href}>{title}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
