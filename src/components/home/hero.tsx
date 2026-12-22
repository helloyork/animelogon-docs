import Link from 'next/link';
import { type Locale, localizedPath } from '@/lib/i18n';
import { appName, downloadRoute, guideRoute } from '@/lib/shared';
import { siteText } from '@/lib/site-text';
import { Film, PauseButton } from './film';
import s from './home.module.css';

/**
 * The first screen: the name, as wide as the page, with waves moving in its letters; one sentence on what
 * AnimeLogon is; and a lock screen from edge to edge.
 */
export function Hero({ locale }: { locale: Locale }) {
  const text = siteText[locale];

  return (
    <header>
      <div className={s.name}>
        <Film file="/static/img/home/name-sunset" height={400} />
        <h1>{appName}</h1>
      </div>
      <div className={s.intro}>
        <p>{text.description}</p>
        <div className={s.buttons}>
          <Link href={localizedPath(downloadRoute, locale)} className={`${s.button} ${s.primary}`}>
            {text.download}
          </Link>
          <Link href={localizedPath(guideRoute, locale)} className={`${s.button} ${s.secondary}`}>
            {text.guide}
          </Link>
        </div>
      </div>
      <div className={s.full}>
        <Film file={`/static/img/home/moving-waterfall-${locale}`} label={text.lockScreens.waterfall} />
        <PauseButton play={text.play} pause={text.pause} />
      </div>
    </header>
  );
}
