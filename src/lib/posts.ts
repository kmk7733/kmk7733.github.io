import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Translation = CollectionEntry<'translations'>;

/** English versions keyed by post id. */
export async function getTranslations(): Promise<Map<string, Translation>> {
  const list = await getCollection('translations');
  return new Map(list.map((t) => [t.id, t]));
}

/** Number of top-level blocks (paragraphs, headings, lists…) in rendered Markdown HTML. */
export function countBlocks(html: string | undefined): number {
  if (!html) return 0;
  const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'wbr']);
  let depth = 0;
  let blocks = 0;
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g)) {
    const [, closing, tag, selfClose] = m;
    const name = tag.toLowerCase();
    if (closing) depth--;
    else {
      if (depth === 0) blocks++;
      if (!VOID.has(name) && !selfClose) depth++;
    }
  }
  return blocks;
}

const time = (p: Post) => (p.data.date ? p.data.date.valueOf() : Number.POSITIVE_INFINITY);

/** Published posts, newest first. Undated posts sort to the top so they get noticed. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => {
    const d = time(b) - time(a);
    return Number.isNaN(d) || d === 0 ? (b.data.episode ?? 0) - (a.data.episode ?? 0) : d;
  });
}

export function postsInSeries(posts: Post[], id: string): Post[] {
  return posts
    .filter((p) => p.data.series === id)
    .sort((a, b) => (a.data.episode ?? 0) - (b.data.episode ?? 0));
}

export function formatDate(date: Date | undefined, lang: 'ko' | 'en' = 'en'): string {
  if (!date) return lang === 'ko' ? '날짜 미정' : 'Undated';
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric',
    month: lang === 'ko' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function shortDate(date: Date | undefined): string {
  if (!date) return '—';
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

/** Plain-text excerpt from the Markdown body, for meta descriptions and RSS. */
export function excerpt(post: Post, max = 140): string {
  if (post.data.description) return post.data.description;
  const text = (post.body ?? '')
    .replace(/^\[\^[^\]]+\]:.*$/gm, '')
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? text.slice(0, max).trimEnd() + '…' : text;
}

/** 'en' when the text has no Hangul, otherwise the given language (for lang attributes). */
export const textLang = (text: string, fallback: string) => (/[\u3131-\uD79D]/.test(text) ? fallback : 'en');
