import { getCollection, type CollectionEntry } from 'astro:content';
import { buildDateCentral, isFutureDate, isProductionBuild, literalDate } from './publish-date.mjs';

export type BlogPost = CollectionEntry<'blog'>;

let loggedHidden = false;

/**
 * Blog posts that should appear on this build, newest first.
 *
 * - Production (VERCEL_ENV=production): non-draft posts whose pubDate is on or
 *   before today's date in Central time. Each non-draft post hidden because of
 *   its date is logged, so a hidden post is never a silent surprise.
 * - Preview and local builds: also include future-dated non-draft posts, so a
 *   blog pull request's preview shows the post being approved. Those pages show
 *   a "Scheduled for" banner (see isScheduled) and every preview page is noindex.
 *
 * Use this everywhere posts are listed: blog index, blog routes, related posts,
 * the homepage and RelatedReading. The sitemap applies the same rule in
 * astro.config.mjs through publish-date.mjs.
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const today = buildDateCentral();
  const production = isProductionBuild();
  const nonDraft = await getCollection('blog', ({ data }) => !data.draft);

  const future = nonDraft.filter((post) => isFutureDate(post.data.pubDate, today));
  if (production && future.length > 0 && !loggedHidden) {
    loggedHidden = true;
    for (const post of future) {
      console.log(
        `[posts] Hidden until ${literalDate(post.data.pubDate)} (build date ${today}, America/Chicago): ${post.slug}`
      );
    }
  }

  const visible = production ? nonDraft.filter((post) => !isFutureDate(post.data.pubDate, today)) : nonDraft;
  return visible.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** True when a post is visible only because this is a preview or local build. */
export function isScheduled(post: BlogPost): boolean {
  return !isProductionBuild() && isFutureDate(post.data.pubDate);
}

/**
 * Three related posts: posts in the same category first, then the rest, each
 * group newest first.
 */
export function relatedPosts(post: BlogPost, posts: BlogPost[], count = 3): BlogPost[] {
  const others = posts.filter((other) => other.slug !== post.slug);
  const byDate = (a: BlogPost, b: BlogPost) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  const sameCategory = others.filter((other) => other.data.category === post.data.category).sort(byDate);
  const rest = others.filter((other) => other.data.category !== post.data.category).sort(byDate);
  return [...sameCategory, ...rest].slice(0, count);
}

export { isProductionBuild };
