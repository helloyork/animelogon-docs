import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { appName, siteIconPath } from '@/lib/shared';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

/**
 * The page for an address that does not exist.
 *
 * It renders its own document because the site's shell lives under `[lang]`,
 * and a request that never resolved to a language never reaches that shell. For
 * the same reason it says everything in both languages.
 */
export const metadata: Metadata = {
  title: `页面不存在 · Page not found | ${appName}`,
  icons: {
    icon: [{ url: siteIconPath, type: 'image/x-icon' }],
    shortcut: siteIconPath,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="zh-CN" className={inter.className} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-sm font-medium tracking-[0.18em] text-fd-muted-foreground uppercase">
          404
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">页面不存在</h1>
        <p lang="en" className="text-lg text-fd-muted-foreground">
          Page not found
        </p>
        <div className="flex gap-3">
          <Link
            href="/"
            className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground"
          >
            返回首页
          </Link>
          <Link
            href="/en"
            lang="en"
            className="rounded-lg border px-4 py-2 text-sm font-medium"
          >
            Home
          </Link>
        </div>
      </body>
    </html>
  );
}
