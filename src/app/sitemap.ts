import type { MetadataRoute } from "next";

import { getPublishedPosts } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();

  const entries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...getProjects().map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      changeFrequency: "yearly" as const,
      priority: project.featured ? 0.9 : 0.8,
    })),
  ];

  if (posts.length > 0) {
    entries.push(
      { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.7 },
      ...posts.map((post) => ({
        url: absoluteUrl(`/blog/${post.slug}`),
        lastModified: post.updatedAt ?? post.publishedAt,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
    );
  }

  return entries;
}
