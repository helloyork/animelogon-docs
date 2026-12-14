import Link from 'next/link';
import type { ReactNode } from 'react';
import s from './home.module.css';

/** A part of the homepage: its name, a sentence, the pages of the documentation on it, and what it shows. */
export function Section({
  title,
  body,
  links,
  children,
}: {
  title: string;
  body: string;
  links: { text: string; href: string }[];
  children: ReactNode;
}) {
  return (
    <section className={s.section}>
      <div className={s.sectionHead}>
        <div>
          <h2 className={s.sectionTitle}>{title}</h2>
          <p className={s.sectionBody}>{body}</p>
        </div>
        <ul className={s.sectionLinks}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={s.arrowLink}>
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </section>
  );
}
