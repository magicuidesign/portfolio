import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import remarkGfm from "remark-gfm";
import { z } from "zod";

import { remarkCodeMeta } from "./src/lib/remark-code-meta";
import { extractHeadings, readingTime } from "./src/lib/slug";

export const BLOG_CATEGORIES = [
  "Kubernetes",
  "Terraform",
  "Cloud",
  "GitOps",
  "CI/CD",
  "Networking",
  "Security",
  "Observability",
  "SRE",
  "Platform Engineering",
] as const;

const posts = defineCollection({
  name: "posts",
  directory: "content/blog",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.string().date(),
    updatedAt: z.string().date().optional(),
    category: z.enum(BLOG_CATEGORIES),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    content: z.string(),
  }),
  transform: async (document, context) => {
    const mdx = await compileMDX(context, document, {
      remarkPlugins: [remarkGfm, remarkCodeMeta],
    });
    return {
      ...document,
      slug: document._meta.path.replace(/\.mdx$/, ""),
      readingTime: readingTime(document.content),
      headings: extractHeadings(document.content),
      mdx,
    };
  },
});

export default defineConfig({
  collections: [posts],
});
