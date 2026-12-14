'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import s from './home.module.css';

const SCREENS = ['waterfall', 'sunset', 'aurora', 'stars'] as const;

/** The one the page opens with; the others follow it in the strip's order. */
const FIRST = SCREENS.indexOf('sunset');

/** How long a lock screen plays before the next one fades in, and how long that fade takes (home.module.css), in milliseconds. */
const STAY = 12000;
const FADE = 1200;

/**
 * Lock screens with moving wallpapers, one fading into the next as theme rotation changes them, with
 * the strip of themes under them that the app has. Choosing one ends the rotation: from then on the
 * visitor decides what is shown. It waits while the pointer is over the picture and stops while it
 * is out of view. Visitors who asked for less motion see still pictures until they press play.
 *
 * A film is fetched only once it is shown or is the next one. Phones, and browsers without AV1, get
 * the smaller H.264 file.
 */
export function LockScreens({ locale }: { locale: Locale }) {
  const text = siteText[locale];
  const names = text.lockScreens;
  const [shown, setShown] = useState(FIRST);
  const [chosen, setChosen] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [fetched, setFetched] = useState<readonly number[]>([FIRST]);
  const screen = useRef<HTMLDivElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const playing = inView && !paused;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- known only in the browser
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    if (!screen.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(screen.current);
    return () => observer.disconnect();
  }, []);

  // The one that is shown plays; the one it replaces goes on until it has faded out.
  useEffect(() => {
    const film = films.current[shown];
    if (playing && film) {
      film.muted = true;
      // Refused, for example while a phone saves power: the still picture stays.
      film.play().catch(() => {});
    }
    const timer = setTimeout(
      () => films.current.forEach((other, i) => (i !== shown || !playing) && other?.pause()),
      playing ? FADE : 0,
    );
    return () => clearTimeout(timer);
  }, [shown, playing]);

  useEffect(() => {
    if (!playing || chosen) return;
    const next = (shown + 1) % SCREENS.length;
    // Fetched once the one that is shown has had time to arrive.
    const ahead = setTimeout(() => setFetched((list) => (list.includes(next) ? list : [...list, next])), STAY / 3);
    const timer = held ? undefined : setTimeout(() => setShown(next), STAY);
    return () => {
      clearTimeout(ahead);
      clearTimeout(timer);
    };
  }, [shown, chosen, held, playing]);

  const film = (id: (typeof SCREENS)[number]) => `/static/img/home/moving-${id}-${locale}`;

  return (
    <div className={s.lock}>
      <div
        ref={screen}
        className={s.lockScreen}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
      >
        {SCREENS.map((id, i) => (
          <video
            key={id}
            ref={(element) => {
              films.current[i] = element;
            }}
            poster={fetched.includes(i) ? `${film(id)}.webp` : undefined}
            width={1920}
            height={1080}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload={fetched.includes(i) ? 'auto' : 'none'}
            aria-label={names[id]}
            aria-hidden={i !== shown}
            data-shown={i === shown}
          >
            <source src={`${film(id)}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' media="(min-width: 768px)" />
            <source src={`${film(id)}.mp4`} type="video/mp4" />
          </video>
        ))}
      </div>
      <div className={s.strip}>
        <div className={s.stripItems} role="group" aria-label={text.themes}>
          {SCREENS.map((id, i) => (
            <button
              key={id}
              type="button"
              className={s.stripItem}
              aria-label={names[id]}
              aria-pressed={i === shown}
              onClick={() => {
                setChosen(true);
                setFetched((list) => (list.includes(i) ? list : [...list, i]));
                setShown(i);
              }}
            >
              <Image src={`${film(id)}.webp`} alt="" width={1920} height={1080} sizes="128px" />
            </button>
          ))}
        </div>
        <button
          type="button"
          className={s.pause}
          data-paused={paused}
          aria-label={paused ? text.play : text.pause}
          onClick={() => setPaused(!paused)}
        />
      </div>
    </div>
  );
}
