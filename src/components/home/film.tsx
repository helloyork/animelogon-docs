'use client';

import { type CSSProperties, useEffect, useRef, useSyncExternalStore } from 'react';
import s from './home.module.css';

/** Whether the visitor has stopped the films; `null` until they press the button, when the system's setting decides. */
let choice: boolean | null = null;
const listeners = new Set<() => void>();
const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

function subscribe(listener: () => void) {
  const system = lessMotion();
  listeners.add(listener);
  system.addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    system.removeEventListener('change', listener);
  };
}

/** All films of the page play or stand still together. Until the page runs in the browser, they stand still. */
const usePaused = () => useSyncExternalStore(subscribe, () => choice ?? lessMotion().matches, () => true);

/**
 * A silent film that loops while it is in view. It is fetched only when it is about to be seen, and its first
 * frame stands in for it until then. Phones, and browsers without AV1, get the smaller H.264 file.
 */
export function Film({
  file,
  width = 1920,
  height = 1080,
  label,
  className,
  style,
}: {
  /** The address of the three files, without what follows the name. */
  file: string;
  width?: number;
  height?: number;
  /** What it shows; a film without it is an ornament. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const film = useRef<HTMLVideoElement>(null);
  const paused = usePaused();

  useEffect(() => {
    const video = film.current;
    if (!video || paused) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        video.muted = true;
        // Refused, for example while a phone saves power: the first frame stays.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: '25% 0px' },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [paused]);

  return (
    <video
      ref={film}
      poster={`${file}.webp`}
      width={width}
      height={height}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      tabIndex={-1}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}
    >
      <source src={`${file}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' media="(min-width: 768px)" />
      <source src={`${file}.mp4`} type="video/mp4" />
    </video>
  );
}

/** Stops and starts every film of the page. */
export function PauseButton({ play, pause }: { play: string; pause: string }) {
  const paused = usePaused();
  return (
    <button
      type="button"
      className={s.pause}
      data-paused={paused}
      aria-label={paused ? play : pause}
      onClick={() => {
        choice = !paused;
        listeners.forEach((listener) => listener());
      }}
    />
  );
}
