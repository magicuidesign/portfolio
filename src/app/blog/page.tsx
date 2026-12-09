import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { getPublishedPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";

const DESCRIPTION =
  "Technical writing on Kubernetes, Terraform, GitOps, CI/CD, cloud networking, security, observability, and platform engineering.";

export function generateMetadata(): Metadata {
  const hasPosts = getPublishedPosts().length > 0;
  return {
    title: "Blog",
    description: DESCRIPTION,
    alternates: { canonical: "/blog" },
    openGraph: { title: "Blog", description: DESCRIPTION, url: "/blog" },
    // An empty listing has no value to search engines.
    robots: hasPosts ? undefined : { index: false, follow: true },
  };
}

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <p className="eyebrow">Writing</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Blog</h1>
      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
        {DESCRIPTION}
      </p>

      {posts.length === 0 ? (
        <div className="mt-14 rounded-2xl border border-dashed border-border-strong px-6 py-14 text-center sm:px-12">
          <p className="text-lg font-semibold tracking-tight">Articles are on the way.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            In-depth write-ups on production infrastructure are being prepared. In the
            meantime, the engineering case studies cover the approach behind recent work.
          </p>
          <Button asChild variant="outline" className="mt-8">
            <Link href="/#work">
              <ArrowLeft aria-hidden />
              View case studies
            </Link>
          </Button>
        </div>
      ) : (
        <ol className="mt-14 border-t border-border">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border">
              <Link href={`/blog/${post.slug}`} className="group block py-8">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle-foreground">
                  <span className="font-medium text-brand">{post.category}</span>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span>{post.readingTime} min read</span>
                </p>
                <h2 className="mt-3 text-xl font-semibold tracking-tight transition-colors group-hover:text-foreground/80">
                  {post.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {post.summary}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </Container>
  );
}
