import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import { siteText } from '@/lib/site-text';
import { Film } from './film';
import s from './home.module.css';

/**
 * The Editor's window over the lake that is open in it: a screenshot of a 1600 x 1000 window at 2560 x 1600.
 * The app draws its own title bar, so the picture already has one.
 */
export function EditorWindow({ locale }: { locale: Locale }) {
  return (
    <div className={s.editor}>
      <Film file="/static/img/home/film-lake" />
      <Image
        src={`/static/img/home/window-editor-${locale}.webp`}
        alt={siteText[locale].editorPicture}
        width={2560}
        height={1600}
        quality={90}
        sizes="(min-width: 1413px) 1300px, 92vw"
      />
    </div>
  );
}
