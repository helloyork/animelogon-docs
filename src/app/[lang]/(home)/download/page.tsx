import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import s from '@/components/download/download.module.css';
import { DownloadPanel } from '@/components/download/download-panel';
import { Wall } from '@/components/download/wall';
import home from '@/components/home/home.module.css';
import { htmlLang, type Locale, localizedPath } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { latestRelease } from '@/lib/release';
import { appName, changelogUrl, downloadRoute, guideRoute, mirrorUrl, productRepoUrl, siteUrl } from '@/lib/shared';
import { siteText } from '@/lib/site-text';

export async function generateMetadata(props: PageProps<'/[lang]/download'>): Promise<Metadata> {
  const locale = (await props.params).lang as Locale;
  const text = siteText[locale];
  return pageMetadata(downloadRoute, locale, { title: text.download, description: text.downloadPage.description });
}

/** The setup program, what it runs on and what Windows says of it, beside a wall of lock screens that play. */
export default async function DownloadPage(props: PageProps<'/[lang]/download'>) {
  const locale = (await props.params).lang as Locale;
  const text = siteText[locale];
  const page = text.downloadPage;
  const release = await latestRelease();
  const guide = (path: string) => localizedPath(`${guideRoute}/${path}`, locale);

  return (
    // The home layout already gives the page its <main>.
    <div className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: appName,
            description: text.description,
            url: siteUrl + localizedPath(downloadRoute, locale),
            applicationCategory: 'DesktopEnhancementApplication',
            operatingSystem: 'Windows 10, Windows 11',
            softwareVersion: release?.version,
            offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
          }).replaceAll('<', '\\u003c'),
        }}
      />
      <div className={s.content}>
        <h1 className={s.title}>{page.title}</h1>
        {release ? (
          <p className={s.version}>
            {release.version}
            <time dateTime={release.published}>
              {new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(release.published))}
            </time>
            <a href={changelogUrl[locale]}>{text.changelog}</a>
          </p>
        ) : null}

        <DownloadPanel
          label={page.button}
          detail={['Windows', release ? `${Math.round(release.size / 1024 / 1024)} MB` : page.allReleases].join(' · ')}
          source={page.source}
          sources={[
            { name: 'GitHub', href: release?.github ?? `${productRepoUrl}/releases/latest` },
            { name: text.mirror, href: release?.mirror ?? mirrorUrl },
          ]}
        />

        <section>
          <h2 className={s.heading}>{page.requirements}</h2>
          <table className={s.table}>
            <thead>
              <tr>
                <th>{page.processor}</th>
                <th>{page.system}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>x64</td>
                <td>{page.windows10and11}</td>
              </tr>
              <tr>
                <td>ARM64</td>
                <td>Windows 11</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className={s.notice}>
          <ShieldAlert aria-hidden />
          <div>
            <h2>{page.unsigned}</h2>
            <p>{page.unsignedBody}</p>
          </div>
        </section>

        <ul className={s.links}>
          <li>
            <Link href={guide('install')} className={home.arrowLink}>
              {page.installGuide}
            </Link>
          </li>
          <li>
            <Link href={guide('first-theme')} className={home.arrowLink}>
              {text.firstTheme}
            </Link>
          </li>
          <li>
            <a href={`${productRepoUrl}/releases`} className={home.arrowLink}>
              {page.allReleases}
            </a>
          </li>
        </ul>
      </div>
      <Wall locale={locale} />
    </div>
  );
}
