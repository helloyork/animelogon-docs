import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import { Film } from './film';
import s from './home.module.css';

/** Each component's picture and its size. */
const PARTS = [
  ['analog', 700, 700],
  ['calendar', 900, 733],
  ['battery', 700, 675],
  ['date', 520, 522],
  ['controls', 900, 361],
  ['flip', 900, 351],
] as const;

/** Six of the built-in components, drawn by AnimeLogon on a transparent ground, over a forest in falling snow. */
export function ComponentsScene({ locale }: { locale: Locale }) {
  const names = siteText[locale].tiles;

  return (
    <div className={s.scene}>
      <Film file="/static/img/home/film-snow" />
      <ul>
        {PARTS.map(([id, width, height]) => (
          <li key={id} data-part={id}>
            <Image
              src={`/static/img/home/part-${id}-${locale}.webp`}
              alt={names[id]}
              width={width}
              height={height}
              sizes="(min-width: 768px) 32vw, 46vw"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
