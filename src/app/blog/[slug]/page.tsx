import { MDXContent } from "@content-collections/mdx/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { OnThisPage } from "@/components/projects/on-this-page";
import { JsonLd } from "@/components/shared/json-ld";
import { profile } from "@/data/profile";
import { getPostBySlug, getPublishedPosts } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { mdxComponents } from "@/mdx-components";

// Only prebuilt slugs exist; anything else is a static 404 with no runtime render.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.summary,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [profile.name],
      tags: post.tags,
      ...(post.image && { images: [{ url: post.image }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const posts = getPublishedPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  const post = posts[index];
  if (!post) notFound();

  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index < posts.length - 1 ? posts[index + 1] : undefined;

  return (
    <Container className="py-14 sm:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          url: absoluteUrl(`/blog/${post.slug}`),
          articleSection: post.category,
          keywords: post.tags.join(", "),
          author: { "@type": "Person", name: profile.name, url: absoluteUrl("/") },
        }}
      />
      <div className="grid gap-12 lg:grid-cols-[1fr_13rem] lg:gap-20">
        <article className="max-w-3xl min-w-0">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            All articles
          </Link>
          <header className="mt-10 border-b border-border pb-10">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-subtle-foreground">
              <span className="font-medium text-brand">{post.category}</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span>{post.readingTime} min read</span>
            </p>
            <h1 className="mt-4 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {post.summary}
            </p>
          </header>
          <div className="prose mt-10 max-w-none text-pretty text-muted-foreground prose-neutral dark:prose-invert prose-p:leading-[1.8]">
            <MDXContent code={post.mdx} components={mdxComponents} />
          </div>
          {post.tags.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          )}
          <nav
            aria-label="More articles"
            className="mt-14 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
          >
            {older ? (
              <Link
                href={`/blog/${older.slug}`}
                className="group flex flex-col gap-1.5 rounded-xl border border-border p-5 hover:border-border-strong"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-subtle-foreground">
                  <ArrowLeft className="size-3.5" aria-hidden /> Older
                </span>
                <span className="font-medium">{older.title}</span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {newer && (
              <Link
                href={`/blog/${newer.slug}`}
                className="group flex flex-col gap-1.5 rounded-xl border border-border p-5 text-right hover:border-border-strong sm:items-end"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-subtle-foreground">
                  Newer <ArrowRight className="size-3.5" aria-hidden />
                </span>
                <span className="font-medium">{newer.title}</span>
              </Link>
            )}
          </nav>
        </article>
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <OnThisPage
              items={post.headings.map((h) => ({
                id: h.id,
                label: h.text,
                depth: h.depth,
              }))}
            />
          </div>
        </aside>
      </div>
    </Container>
  );
}
