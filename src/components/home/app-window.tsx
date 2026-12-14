import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import s from './home.module.css';

/**
 * A window of AnimeLogon: a screenshot of a 1280 x 800 or 1600 x 1000 window at 2560 x 1600. The app
 * draws its own title bar, so the picture already has one. This adds what Windows 11 draws round a
 * window: the rounded corners, the hairline border and the shadow.
 */
export function AppWindow({
  locale,
  picture,
  alt,
}: {
  locale: Locale;
  picture: 'themes' | 'editor';
  alt: string;
}) {
  return (
    <div className={s.window}>
      <Image
        src={`/static/img/home/window-${picture}-${locale}.webp`}
        alt={alt}
        width={2560}
        height={1600}
        quality={90}
        sizes="(min-width: 1344px) 1280px, (min-width: 768px) 96vw, 720px"
      />
    </div>
  );
}
