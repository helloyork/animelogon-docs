import { getLLMText, source } from '@/lib/source';

export const revalidate = false;

/** Every page of the documentation as Markdown, in the default language (Chinese). */
export async function GET() {
  const scanned = await Promise.all(source.getPages().map(getLLMText));

  return new Response(scanned.join('\n\n'));
}
