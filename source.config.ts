import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

/**
 * The documentation: `content/docs/<path>.zh.mdx` is the page as written, and
 * `content/docs/<path>.en.mdx` beside it is its English translation. Each
 * folder orders its pages with `meta.zh.json` and `meta.en.json`.
 *
 * Frontmatter and `meta.*.json` are checked against these schemas at build
 * time; extend them here when a page needs a field of its own.
 */
export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      // Keeps each page's Markdown, which the "copy as Markdown" button and the
      // /llms.txt routes serve.
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: {},
});
