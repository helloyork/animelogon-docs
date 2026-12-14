import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Callout } from 'fumadocs-ui/components/callout';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { type Locale, i18n } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { docsRoute, pageSourceUrl } from '@/lib/shared';
import { getPageMarkdownUrl, isWrittenIn, source } from '@/lib/source';
import { siteText } from '@/lib/site-text';

type DocsPageProps = PageProps<'/[lang]/docs/[[...slug]]'>;

export default async function Page(props: DocsPageProps) {
  const params = await props.params;
  const locale = params.lang as Locale;
  const page = source.getPage(params.slug, locale);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;
  // An English address whose page is not translated yet is served the Chinese
  // original (Chinese is the fallback language); say so rather than leave the
  // reader wondering why the page is in another language.
  const untranslated = locale !== i18n.defaultLanguage && !isWrittenIn(page, locale);

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl}>{siteText[locale].copyMarkdown}</MarkdownCopyButton>
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={`${pageSourceUrl}/${page.path}`}>
          {siteText[locale].open}
        </ViewOptionsPopover>
      </div>
      <DocsBody>
        {untranslated ? <Callout type="info">{siteText[locale].untranslated}</Callout> : null}
        <MDX
          components={getMDXComponents({
            // Resolves `./other.mdx` to the page in the reader's language, so a
            // link is written the same way in both languages.
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: DocsPageProps): Promise<Metadata> {
  const params = await props.params;
  const locale = params.lang as Locale;
  const page = source.getPage(params.slug, locale);
  if (!page) notFound();

  return pageMetadata([docsRoute, ...page.slugs].join('/'), locale, {
    title: page.data.title,
    description: page.data.description,
  });
}
