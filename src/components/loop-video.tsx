'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * A short film without sound that goes round by itself, for showing on a page what something looks like in motion:
 * `<LoopVideo src="/static/img/docs/tutorials/x.zh" label="…" pause="暂停" play="播放" />`. Three files go with a `src`:
 * `.av1.mp4`, `.mp4` (H.264, for browsers without AV1) and `.webp`, the first frame.
 *
 * It plays only while it is in view. Visitors who asked for less motion see the first frame until they press play.
 */
export function LoopVideo({ src, label, pause, play }: { src: string; label: string; pause: string; play: string }) {
  const film = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- known only in the browser
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    if (!film.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(film.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!film.current) return;
    if (inView && !paused) {
      film.current.muted = true;
      // Refused, for example while a phone saves power: the first frame stays.
      film.current.play().catch(() => {});
    } else film.current.pause();
  }, [inView, paused]);

  const Icon = paused ? Play : Pause;
  return (
    <figure className="not-prose group relative my-6 overflow-hidden rounded-xl border">
      <video
        ref={film}
        className="block h-auto w-full"
        poster={`${src}.webp`}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="metadata"
        aria-label={label}
      >
        <source src={`${src}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.10"' />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        className="absolute bottom-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-0 transition-opacity hover:bg-black/70 focus-visible:opacity-100 group-hover:opacity-100 data-[paused=true]:opacity-100"
        data-paused={paused}
        aria-label={paused ? play : pause}
        onClick={() => setPaused(!paused)}
      >
        <Icon className="size-4" aria-hidden />
      </button>
    </figure>
  );
}
