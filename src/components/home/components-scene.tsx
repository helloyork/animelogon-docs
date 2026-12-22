import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import { Film } from './film';
import s from './home.module.css';

/** A card in a component's picture: left, top, width, height and the radius of its corners, in the picture's pixels. */
type Card = readonly [number, number, number, number, number];

/** Each component's picture, its size, and the cards in it. */
const PARTS: { id: keyof (typeof siteText)['zh']['tiles']; width: number; height: number; cards: Card[] }[] = [
  { id: 'analog', width: 700, height: 700, cards: [[13, 9, 674, 673, 337]] },
  { id: 'calendar', width: 900, height: 733, cards: [[16, 10, 867, 702, 92]] },
  { id: 'battery', width: 700, height: 675, cards: [[14, 10, 671, 645, 167]] },
  { id: 'date', width: 520, height: 522, cards: [[39, 26, 440, 445, 62]] },
  { id: 'controls', width: 900, height: 361, cards: [[14, 10, 871, 332, 96]] },
  { id: 'flip', width: 900, height: 351, cards: [47, 243, 469, 665].map((x): Card => [x, 35, 186, 254, 32]) },
];

/**
 * Six of the built-in components, drawn by AnimeLogon on a transparent ground, over a forest in falling snow.
 * A picture cannot blur what is behind it, so the page draws the frosted glass of each card under it, as the
 * settings app does over a wallpaper that plays.
 */
export function ComponentsScene({ locale }: { locale: Locale }) {
  const names = siteText[locale].tiles;

  return (
    <div className={s.scene}>
      <Film file="/static/img/home/film-snow" />
      <ul>
        {PARTS.map(({ id, width, height, cards }) => (
          <li key={id} data-part={id}>
            {cards.map(([x, y, w, h, radius]) => (
              <span
                key={x}
                className={s.glass}
                style={{
                  left: `${(x / width) * 100}%`,
                  top: `${(y / height) * 100}%`,
                  width: `${(w / width) * 100}%`,
                  height: `${(h / height) * 100}%`,
                  borderRadius: `${(radius / width) * 100}cqw`,
                }}
              />
            ))}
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
