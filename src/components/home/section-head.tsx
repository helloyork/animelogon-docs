import Link from 'next/link';
import s from './home.module.css';

/** What opens a part of the homepage: its name in large type, a sentence, and the pages of the documentation on it. */
export function SectionHead({
  title,
  body,
  links,
}: {
  title: string;
  body: string;
  links: { text: string; href: string }[];
}) {
  return (
    <div className={s.head}>
      <h2>{title}</h2>
      <div>
        <p>{body}</p>
        <ul className={s.links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.text}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
