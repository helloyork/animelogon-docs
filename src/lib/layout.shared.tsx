import Image from 'next/image';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, productRepoUrl, siteLogoPath } from './shared';
import { type Locale, i18n, localizedPath } from './i18n';

/** What the home layout and the docs layout share: the brand in the nav, and the GitHub link. */
export function baseOptions(locale: Locale = i18n.defaultLanguage): BaseLayoutProps {
  return {
    nav: {
      url: localizedPath('/', locale),
      title: (
        <span className="inline-flex items-center gap-2 font-semibold">
          <Image
            src={siteLogoPath}
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0"
            unoptimized
          />
          <span>{appName}</span>
        </span>
      ),
    },
    githubUrl: productRepoUrl,
  };
}
