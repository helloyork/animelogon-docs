'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import s from './download.module.css';

/** The button that downloads the setup program, and the choice of where it comes from. */
export function DownloadPanel({
  label,
  detail,
  source,
  sources,
}: {
  label: string;
  detail: string;
  /** The name of the choice. */
  source: string;
  /** The first is chosen until the visitor chooses another. */
  sources: { name: string; href: string }[];
}) {
  const [chosen, setChosen] = useState(0);

  return (
    <div className={s.panel}>
      <a href={sources[chosen].href} className={s.button}>
        <Download aria-hidden />
        <span>
          {label}
          <small>{detail}</small>
        </span>
      </a>
      <fieldset className={s.sources}>
        <legend>{source}</legend>
        <div>
          {sources.map(({ name }, i) => (
            <label key={name}>
              <input type="radio" name="source" checked={i === chosen} onChange={() => setChosen(i)} />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
