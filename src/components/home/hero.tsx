import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { LockScreens } from '@/components/home/lock-screens';
import { type Locale, localizedPath } from '@/lib/i18n';
import { appName, downloadRoute, guideRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';
import s from './home.module.css';

/** When an element starts its entrance, in seconds after the page appears. */
const after = (seconds: number) => ({ '--delay': `${seconds}s` }) as CSSProperties;

/**
 * The first screen: the name, one sentence on what AnimeLogon is and two buttons over a painted dusk
 * landscape (scripts/make-twilight-ridges.py), with lock screens playing in its valley.
 */
export function Hero({ locale }: { locale: Locale }) {
  const text = siteText[locale];

  return (
    <header className={s.hero}>
      <div className={s.words}>
        <h1 style={after(0.15)} className={`${s.enter} ${s.name}`}>
          {appName}
        </h1>
        <p style={after(0.3)} className={`${s.enter} ${s.lead}`}>
          {text.description}
        </p>
        <div style={after(0.45)} className={`${s.enter} ${s.buttons}`}>
          <Link href={localizedPath(downloadRoute, locale)} className={`${s.button} ${s.primary}`}>
            {text.download}
          </Link>
          <Link href={localizedPath(guideRoute, locale)} className={`${s.button} ${s.secondary}`}>
            {text.guide}
          </Link>
        </div>
      </div>
      <div className={s.stage}>
        <div className={s.art} aria-hidden>
          <Image
            src="/static/img/home/twilight-ridges.webp"
            alt=""
            fill
            sizes="(max-width: 767px) 1300px, (max-width: 1666px) 2000px, 120vw"
            className="object-cover"
            priority
          />
        </div>
        <div className={`${s.windowFrame} ${s.windowEnter}`}>
          <LockScreens locale={locale} />
        </div>
      </div>
    </header>
  );
}
