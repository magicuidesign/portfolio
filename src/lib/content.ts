import { allPosts } from "content-collections";

export type Post = (typeof allPosts)[number];

/** Published (non-draft) posts, newest first. */
export function getPublishedPosts(): Post[] {
  return allPosts
    .filter((post) => !post.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function hasPublishedPosts(): boolean {
  return getPublishedPosts().length > 0;
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}
