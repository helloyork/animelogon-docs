import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import s from './home.module.css';

const TILES = ['flip', 'controls', 'calendar', 'analog', 'moon', 'battery'] as const;

/** Six of the built-in components, each drawn by AnimeLogon over a part of a photograph. */
export function ComponentTiles({ locale }: { locale: Locale }) {
  const names = siteText[locale].tiles;

  return (
    <ul className={s.tiles}>
      {TILES.map((id) => (
        <li key={id}>
          <figure className={s.tile}>
            <Image
              src={`/static/img/home/component-${id}-${locale}.webp`}
              alt=""
              width={1200}
              height={900}
              sizes="(min-width: 1344px) 416px, (min-width: 768px) 32vw, 48vw"
            />
            <figcaption>{names[id]}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
