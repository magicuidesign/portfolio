# Folder structure

Tracked files and directories only. Excluded: `node_modules/`, `.next/`,
`.content-collections/`, `.git/`, `test-results/`, `playwright-report/` and
`.github/modernize/` (all generated, installed or unrelated tooling), plus generated
`next-env.d.ts` and `tsconfig.tsbuildinfo`.

```text
.
├── .dockerignore                 Keeps the Docker build context minimal; excludes secrets, docs, tests
├── .env.example                  Public build-time variables (SITE_URL, GITHUB_URL, LINKEDIN_URL)
├── .github/
│   ├── dependabot.yml            Weekly npm, monthly GitHub Actions and Docker updates
│   └── workflows/
│       └── ci.yml                Quality, audit and container jobs (no deploy)
├── .gitignore
├── .nvmrc                        Node 24
├── .prettierignore
├── .prettierrc.json              Prettier + Tailwind class sorting (cn, cva)
├── AGENTS.md                     Canonical guidance for contributors and coding agents
├── CLAUDE.md                     Claude Code notes; defers to AGENTS.md
├── Dockerfile                    Multi-stage production image (deps, build, runtime)
├── LICENSE                       MIT; retains the original template copyright notice
├── README.md                     Project overview and quick start
├── components.json               shadcn/ui CLI configuration
├── compose.yaml                  Hardened local/production container definition
├── content/
│   └── blog/
│       └── README.md             Blog authoring guide (not published; only *.mdx is collected)
├── content-collections.ts        Blog schema (zod), categories, MDX compile, reading time, headings
├── docs/
│   ├── architecture.md           Rendering, data flow, diagrams, security, CI
│   ├── coding-patterns.md        Conventions and recipes
│   ├── deployment.md             Vercel, Docker, Nginx, CSP, operations
│   └── folder-structure.md       This file
├── eslint.config.mjs             Flat config: eslint-config-next (core-web-vitals, typescript)
├── next.config.mjs               Standalone output, security headers, content-collections plugin
├── package.json                  Scripts, dependencies, pnpm version (packageManager)
├── playwright.config.ts          E2E config; serves `pnpm start` on 3200 or uses E2E_BASE_URL
├── pnpm-lock.yaml                Lockfile (always install with --frozen-lockfile)
├── pnpm-workspace.yaml           allowBuilds, security overrides, documented audit exceptions
├── postcss.config.mjs            Tailwind v4 PostCSS plugin
├── src/
│   ├── app/                      Routes, metadata files and global CSS (App Router)
│   │   ├── api/
│   │   │   └── health/
│   │   │       └── route.ts      Liveness JSON, no-store
│   │   ├── blog/
│   │   │   ├── [slug]/
│   │   │   │   ├── opengraph-image.tsx   Per-post social image
│   │   │   │   └── page.tsx      Post page: TOC, reading time, JSON-LD, prev/next
│   │   │   └── page.tsx          Blog index and empty state (noindex while empty)
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       ├── opengraph-image.tsx   Per-case-study social image
│   │   │       └── page.tsx      Case study page, statically generated
│   │   ├── apple-icon.tsx        Generated Apple touch icon
│   │   ├── globals.css           Tailwind v4 config, oklch tokens (--brand, --diagram-*), prose styles
│   │   ├── icon.svg              Favicon
│   │   ├── layout.tsx            Fonts, global metadata, JSON-LD, theme, header/footer, icon sprite
│   │   ├── manifest.ts           Web app manifest
│   │   ├── not-found.tsx         404 page
│   │   ├── opengraph-image.tsx   Site-wide social image
│   │   ├── page.tsx              Home: composes the nine sections
│   │   ├── robots.ts             robots.txt (disallows /api/, links sitemap)
│   │   └── sitemap.ts            sitemap.xml (blog entries only when posts exist)
│   ├── components/
│   │   ├── architecture/         Architecture diagram system
│   │   │   ├── primitives.tsx    DiagramFrame, Boundary, Node, Edge, EdgeLabel
│   │   │   ├── registry.tsx      DiagramKey to component map, ArchitectureDiagram
│   │   │   ├── delivery-pipeline.tsx       Responsive HTML pipeline (not SVG)
│   │   │   ├── hero-illustration.tsx       Decorative hero Kubernetes illustration
│   │   │   ├── hybrid-network.tsx          Site-to-site VPN / hybrid network diagram
│   │   │   ├── iac-standardization.tsx     Standardized IaC modules diagram
│   │   │   ├── kubernetes-platform.tsx     Managed Kubernetes platform diagram
│   │   │   ├── observability.tsx           Metrics and logging diagram
│   │   │   └── terraform-multicloud.tsx    Multi-cloud Terraform diagram
│   │   ├── layout/               Page shell
│   │   │   ├── container.tsx     Width-constrained content wrapper
│   │   │   ├── mobile-nav.tsx    Mobile menu (client)
│   │   │   ├── nav-links.tsx     Desktop navigation (client)
│   │   │   ├── section.tsx       Section shell: eyebrow, heading, lede
│   │   │   ├── site-footer.tsx   Footer; year computed at build time
│   │   │   ├── site-header.tsx   Header with wordmark, nav, theme toggle
│   │   │   └── skip-link.tsx     Skip to main content
│   │   ├── mdx/                  Blog MDX rendering
│   │   │   ├── code-block.tsx    Shiki highlighting and copy button (client)
│   │   │   └── media-container.tsx         Image or video frame, available in MDX posts
│   │   ├── projects/             Case study presentation
│   │   │   ├── case-study-card.tsx         Card used in the work grid
│   │   │   ├── case-study-section.tsx      Titled section within a case study
│   │   │   ├── featured-case-study.tsx     Featured case study with diagram
│   │   │   ├── on-this-page.tsx            In-page table of contents
│   │   │   ├── outcome.tsx                 Supplied outcome callout
│   │   │   └── tech-list.tsx               Technology chips with icons
│   │   ├── sections/             One component per home section
│   │   │   ├── about.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── credentials.tsx
│   │   │   ├── experience.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── impact.tsx
│   │   │   ├── philosophy.tsx
│   │   │   ├── technology.tsx
│   │   │   └── work.tsx
│   │   ├── shared/
│   │   │   ├── json-ld.tsx       Safe JSON-LD script element
│   │   │   ├── logo-mark.tsx     Monogram used in header and favicon
│   │   │   ├── social-icon.tsx   GitHub / LinkedIn icons
│   │   │   └── tech-icon.tsx     Technology to icon map (ICONS), TechIcon, TechIconSprite
│   │   ├── ui/                   shadcn/ui primitives
│   │   │   ├── accordion.tsx
│   │   │   └── button.tsx
│   │   ├── mode-toggle.tsx       Light / dark / system switch (client)
│   │   └── theme-provider.tsx    next-themes provider (client)
│   ├── data/                     Typed content; the only place personal content lives
│   │   ├── certifications.ts     Titles only (no providers or dates)
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── metrics.ts            Supplied impact metrics
│   │   ├── navigation.ts         Primary nav and Blog item
│   │   ├── principles.ts
│   │   ├── profile.ts            Identity, contact, about copy, social
│   │   ├── projects.ts           Six case studies
│   │   ├── site.ts               Canonical origin from NEXT_PUBLIC_SITE_URL
│   │   └── skills.ts             Technology categories
│   ├── lib/                      Pure helpers (unit tested)
│   │   ├── contact.ts            mailto / tel / wa.me hrefs, phone formatting
│   │   ├── content.ts            Blog queries over generated content
│   │   ├── navigation.ts         Nav items; Blog only when posts exist
│   │   ├── og.tsx                Shared Open Graph image renderer
│   │   ├── projects.ts           Ordering, featured, adjacent
│   │   ├── remark-code-meta.ts   Code fence metadata to data attributes
│   │   ├── seo.ts                absoluteUrl, JSON-LD builders and serializer
│   │   ├── skills.ts             Derives demonstrated technologies
│   │   ├── slug.ts               slugify, readingTime, extractHeadings
│   │   ├── social.ts             Valid social links only
│   │   └── utils.ts              cn(), formatDate()
│   ├── mdx-components.tsx        MDX element mapping (anchored headings, code blocks)
│   └── types/
│       └── portfolio.ts          Domain types for all content
├── tests/
│   ├── e2e/                      Playwright against the production build
│   │   ├── fixtures.ts           Fails tests on console errors and hydration warnings
│   │   ├── home.spec.ts          Home sections, nav, contact, theme, mobile menu
│   │   ├── pages.spec.ts         Case studies, blog, health, sitemap, robots, headers
│   │   └── quality.spec.ts       Overflow across viewports and themes, axe audits
│   └── unit/                     Vitest
│       ├── data.test.ts          Content integrity and icon coverage
│       ├── lib.test.ts           Helper behaviour
│       └── template-content.test.ts   Guards against original template content
├── tsconfig.json                 Strict TS, `@/*` and `content-collections` path aliases
└── vitest.config.mts             Unit test config and aliases
```

## Generated and ignored output

| Path                                  | Produced by                 | Notes                                             |
| ------------------------------------- | --------------------------- | ------------------------------------------------- |
| `.next/`                              | `next dev`, `next build`    | Includes `.next/standalone` used by Docker        |
| `.content-collections/`               | `content-collections build` | Typed blog data imported as `content-collections` |
| `next-env.d.ts`                       | Next.js                     | Git-ignored                                       |
| `test-results/`, `playwright-report/` | Playwright                  | Git-ignored; report uploaded by CI on failure     |

There is no `public/` directory; icons and Open Graph images are generated by route
files. If one is added, the `Dockerfile` must also copy it into the runtime stage.
