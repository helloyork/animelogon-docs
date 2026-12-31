import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

/*
 * Orama, the search engine behind fumadocs, has no Chinese language of its own
 * and splits text on spaces, which Chinese does not have. This tokenizer indexes
 * every Han character and every pair of adjacent ones, so a query of one or two
 * characters matches anywhere in a word; runs of Latin letters and digits stay
 * whole words, so `settings.ini` and `WebView2` are found as written.
 */
// What a query is made of is anyone's to send, so the tokens remembered are not left to grow without end.
const MAX_REMEMBERED_TOKENS = 20000;
const zhNormalizationCache = new Map<string, string>();
const hanText = /^\p{Script=Han}+$/u;
const searchSegments = /[\p{Script=Han}]+|[\p{Letter}\p{Number}_'-]+/gu;

function normalizeSearchToken(token: string, prop = ''): string {
  const cacheKey = `${prop}:${token}`;
  const cached = zhNormalizationCache.get(cacheKey);
  if (cached !== undefined) {
    return cached;
  }

  const normalized = token
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '');

  if (zhNormalizationCache.size >= MAX_REMEMBERED_TOKENS) zhNormalizationCache.clear();
  zhNormalizationCache.set(cacheKey, normalized);
  return normalized;
}

function tokenizeHanText(text: string, prop?: string): string[] {
  const chars = Array.from(text);
  const tokens = chars.map((char) => normalizeSearchToken(char, prop));

  for (let i = 0; i < chars.length - 1; i += 1) {
    tokens.push(normalizeSearchToken(`${chars[i]}${chars[i + 1]}`, prop));
  }

  return tokens;
}

const zhTokenizer = {
  language: 'zh',
  normalizationCache: zhNormalizationCache,
  tokenize(raw: string, language?: string, prop?: string): string[] {
    if (language && language !== zhTokenizer.language) {
      return [];
    }

    const tokens: string[] = [];

    for (const match of raw.matchAll(searchSegments)) {
      const segment = match[0];
      tokens.push(
        ...(hanText.test(segment)
          ? tokenizeHanText(segment, prop)
          : [normalizeSearchToken(segment, prop)]),
      );
    }

    return Array.from(new Set(tokens.filter(Boolean)));
  },
};

export const { GET } = createFromSource(source, {
  localeMap: {
    en: 'english',
    zh: {
      components: {
        tokenizer: zhTokenizer,
      },
    },
  },
});
