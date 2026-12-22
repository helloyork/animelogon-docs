import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import { Film } from './film';
import s from './home.module.css';

/** The small ones are films of the download page. */
const SMALL = ['blossom', 'autumn', 'cliff', 'dusk', 'milky'] as const;

/** Six lock screens that play: a large one with two beside it, and three below. */
export function ThemeWall({ locale }: { locale: Locale }) {
  const names = siteText[locale].lockScreens;

  return (
    <div className={s.wall}>
      <Film file={`/static/img/home/moving-aurora-${locale}`} label={names.aurora} />
      {SMALL.map((id) => (
        <Film key={id} file={`/static/img/download/wall-${id}-${locale}`} width={854} height={480} label={names[id]} />
      ))}
    </div>
  );
}
