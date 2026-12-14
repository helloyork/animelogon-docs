'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import home from '@/components/home/home.module.css';
import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import s from './download.module.css';

/**
 * The columns of the wall, and the seconds each takes to move on by its own height. Neighbours move in
 * opposite directions, so that the wall does not look like one sheet sliding by.
 */
const COLUMNS = [
  { seconds: 96, films: ['waterfall', 'milky', 'blossom', 'lake'] },
  { seconds: 118, films: ['sunset', 'aurora', 'autumn', 'stars'] },
  { seconds: 104, films: ['cliff', 'snow', 'northern', 'dusk'] },
];

/** A column is its films this many times over: what is left of it while it moves by one has to cover the wall. */
const COPIES = 4;

/**
 * A tilted wall of lock screens that drift past and play: what AnimeLogon does, seen at a glance. It is an
 * ornament, so it is hidden from assistive technology and starts once the page itself has loaded.
 *
 * Only the films in view play. Visitors who asked for less motion see still pictures until they press play.
 */
export function Wall({ locale }: { locale: Locale }) {
  const text = siteText[locale];
  const wall = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setPaused(false);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!wall.current || paused) return;
    const films = wall.current.querySelectorAll('video');
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const film = target as HTMLVideoElement;
        film.muted = true;
        // Refused, for example while a phone saves power: the first frame stays.
        if (isIntersecting) film.play().catch(() => {});
        else film.pause();
      }
    });
    films.forEach((film) => observer.observe(film));
    return () => {
      observer.disconnect();
      films.forEach((film) => film.pause());
    };
  }, [paused]);

  return (
    <div className={s.wall} data-paused={paused}>
      <div ref={wall} className={s.view} aria-hidden>
        <div className={s.columns}>
          {COLUMNS.map(({ seconds, films }, column) => (
            <div
              key={column}
              className={s.column}
              style={{ '--seconds': `${seconds}s`, '--copies': COPIES, '--direction': column % 2 ? 'reverse' : 'normal' } as CSSProperties}
            >
              {Array.from({ length: COPIES }, () => films)
                .flat()
                .map((film, i) => {
                  const file = `/static/img/download/wall-${film}-${locale}`;
                  return (
                    <video key={i} poster={`${file}.webp`} width={854} height={480} muted loop playsInline disablePictureInPicture preload="none" tabIndex={-1}>
                      <source src={`${file}.av1.mp4`} type='video/mp4; codecs="av01.0.04M.08"' />
                      <source src={`${file}.mp4`} type="video/mp4" />
                    </video>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={`${home.pause} ${s.pause}`}
        data-paused={paused}
        aria-label={paused ? text.play : text.pause}
        onClick={() => setPaused(!paused)}
      />
    </div>
  );
}
