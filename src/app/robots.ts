import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/shared';

export default function robots(): MetadataRoute.Robots {
  return {
    // The pages' Markdown and the search answer tools, not search results.
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/llms.mdx/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
