# Architecture

## Overview

A statically generated Next.js 16.5 App Router site. There is no database, CMS or
server-side session. Content is TypeScript data plus MDX files, compiled at build
time. The only runtime-dynamic endpoint is `/api/health`.

```text
src/types/portfolio.ts  ->  src/data/*.ts  ->  src/lib/*.ts  ->  components  ->  src/app routes
      (types)               (content)          (pure helpers)    (rendering)     (pages, metadata)

content/blog/*.mdx  ->  content-collections (zod schema, MDX compile)  ->  .content-collections/generated
                                                                           -> src/lib/content.ts -> blog routes
```

## Technology

| Concern      | Implementation                                                             |
| ------------ | -------------------------------------------------------------------------- |
| Framework    | Next.js 16.5, React 19, App Router, `reactStrictMode`                      |
| Language     | TypeScript strict; `@/*` alias to `src/*`                                  |
| Styling      | Tailwind CSS v4, configured in CSS (`src/app/globals.css`), no config file |
| Components   | shadcn/ui primitives in `src/components/ui` (`button`, `accordion`)        |
| Theming      | `next-themes` (class strategy, system default); oklch design tokens        |
| Blog         | `content-collections` + `@content-collections/mdx`, `remark-gfm`           |
| Highlighting | Shiki (`shiki/bundle/web`), client-side in `components/mdx/code-block.tsx` |
| Icons        | `simple-icons` (CC0 brand marks), `lucide-react` glyphs                    |
| Fonts        | Geist and Geist Mono via `next/font/google` (self-hosted by Next at build) |
| Output       | `output: "standalone"` for the container image                             |

## Rendering model

| Route                      | Rendering                         | Notes                                                             |
| -------------------------- | --------------------------------- | ----------------------------------------------------------------- |
| `/`                        | Static                            | Nine sections composed in `src/app/page.tsx`                      |
| `/projects/[slug]`         | Static, `dynamicParams = false`   | Params from `getProjects()`; six case studies                     |
| `/blog`                    | Static                            | Empty state and `noindex` while there are no published posts      |
| `/blog/[slug]`             | Static, `dynamicParams = false`   | Params from published posts                                       |
| `/api/health`              | Dynamic (`force-dynamic`)         | `{ status: "ok", uptime }`, `Cache-Control: no-store`             |
| `/sitemap.xml`             | Generated (`sitemap.ts`)          | Home and case studies; blog entries only when posts exist         |
| `/robots.txt`              | Generated (`robots.ts`)           | Allows `/`, disallows `/api/`, references the sitemap             |
| `/manifest.webmanifest`    | Generated (`manifest.ts`)         | `display: browser`                                                |
| `/icon.svg`, `/apple-icon` | Static file / generated PNG       | Favicon and Apple touch icon                                      |
| Open Graph images          | Generated (`opengraph-image.tsx`) | Site, per case study, per blog post; shared renderer `lib/og.tsx` |

Home sections, in order: hero, impact, about, work, experience, technology,
philosophy, credentials, contact. Each uses the `Section` shell
(`components/layout/section.tsx`), which provides the eyebrow, heading and
`aria-labelledby` wiring.

The root layout (`src/app/layout.tsx`) provides fonts, global metadata, `Person` and
`WebSite` JSON-LD, the theme provider, skip link, header, footer and the icon sprite.
Navigation items come from `getNavItems()`, so the Blog link appears only when
published posts exist.

## Data layer

| Module                        | Role                                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/types/portfolio.ts`      | Domain types: `Profile`, `Metric`, `Experience`, `CaseStudy`, `DiagramKey`, `TechCategory`, `Principle`, `Certification`, `Education`, `NavItem` |
| `src/data/*.ts`               | Content: profile, site, metrics, experience, projects, skills, principles, certifications, education, navigation                                 |
| `src/lib/social.ts`           | `getSocialLinks`, `isValidUrl`: drops missing or non-http(s) URLs                                                                                |
| `src/lib/contact.ts`          | `mailto:`, `tel:` and `https://wa.me/` hrefs, phone formatting, channel list                                                                     |
| `src/lib/projects.ts`         | Numbered ordering, featured project, previous/next neighbours                                                                                    |
| `src/lib/skills.ts`           | Derives "demonstrated in case studies" from project technologies                                                                                 |
| `src/lib/seo.ts`              | `absoluteUrl`, safe JSON-LD serialization, `Person` and `WebSite` data                                                                           |
| `src/lib/content.ts`          | Blog queries: published posts (newest first), by slug, `hasPublishedPosts`                                                                       |
| `src/lib/navigation.ts`       | Primary navigation, with Blog inserted before Contact when posts exist                                                                           |
| `src/lib/slug.ts`             | `slugify`, `readingTime`, `extractHeadings` (shared by build and UI)                                                                             |
| `src/lib/og.tsx`              | Shared Open Graph image renderer (1200x630)                                                                                                      |
| `src/lib/remark-code-meta.ts` | Remark plugin exposing code fence `title="..."` as data attributes                                                                               |
| `src/lib/utils.ts`            | `cn()` and UTC-stable `formatDate`                                                                                                               |

`src/data/site.ts` resolves `NEXT_PUBLIC_SITE_URL` to an origin, falling back to
`http://localhost:3000` when unset or invalid. Social URLs on the profile come from
`NEXT_PUBLIC_GITHUB_URL` and `NEXT_PUBLIC_LINKEDIN_URL`; when absent, the header,
footer, contact section and JSON-LD `sameAs` omit them.

## Blog pipeline

1. `content-collections.ts` defines the `posts` collection over `content/blog/**/*.mdx`.
2. The zod schema validates front matter: `title`, `summary`, `publishedAt` (ISO date),
   optional `updatedAt`, `category` (enum `BLOG_CATEGORIES`), `tags`, optional `image`,
   `draft` (default `false`). Invalid front matter fails the build.
3. The transform compiles MDX (`remark-gfm`, `remarkCodeMeta`) and adds `slug`
   (file name without extension), `readingTime` and `headings` (h2/h3 for the
   table of contents).
4. `withContentCollections` in `next.config.mjs` runs this during `next build` and
   `next dev`. `pnpm typecheck` and `pnpm test` run `content-collections build`
   first so generated types exist.
5. Pages use `src/lib/content.ts`. Drafts are excluded everywhere (listing, routes,
   sitemap, navigation). Code blocks are rendered by the client component
   `CodeBlock`, which highlights with Shiki (`github-light` / `github-dark`) after
   mount and provides a copy button.

While no published posts exist: `/blog` renders an empty state and sets `noindex`,
the nav link and sitemap entries are omitted, and `/blog/[slug]` has no params.

## Architecture diagrams

Located in `src/components/architecture`.

| File                                                                                                                        | Role                                                                |
| --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `primitives.tsx`                                                                                                            | `DiagramFrame`, `Boundary`, `Node`, `Edge`, `EdgeLabel`             |
| `kubernetes-platform.tsx`, `terraform-multicloud.tsx`, `observability.tsx`, `hybrid-network.tsx`, `iac-standardization.tsx` | SVG diagrams built from the primitives                              |
| `delivery-pipeline.tsx`                                                                                                     | Responsive HTML (stage list), not SVG                               |
| `registry.tsx`                                                                                                              | `diagrams: Record<DiagramKey, Component>` and `ArchitectureDiagram` |
| `hero-illustration.tsx`                                                                                                     | Compact decorative Kubernetes illustration for the hero             |

Design rules:

- Pure server-rendered SVG; no charting or diagram library.
- Coordinates are in viewBox units. `DiagramFrame` scales the SVG to the container but
  enforces a `minWidth` (default 720). Below that width the diagram scrolls
  horizontally inside a focusable `role="region"`, and a "Swipe to explore" hint shows
  on small screens. This avoids shrinking text below legibility and avoids page-level
  overflow.
- Each frame exposes `<title>` and `<desc>` (description plus an inventory of
  components) through `aria-labelledby`, and a visible "Representative architecture"
  badge and disclaimer.
- `Edge` takes orthogonal points, renders rounded corners and computes arrowheads from
  the final segment direction. `flow` adds an animated accent path (disabled under
  `prefers-reduced-motion`); `dashed` marks control-plane or asynchronous links;
  `label` places an `EdgeLabel` at the midpoint of the longest segment or at `labelAt`.
- Colors come from tokens only: `--diagram-canvas`, `--diagram-node`,
  `--diagram-node-border`, `--diagram-boundary`, `--diagram-edge`,
  `--diagram-label`, plus `--brand` for emphasis and flow. Both themes are defined in
  `globals.css`.
- A case study selects its diagram with `diagram: DiagramKey` in
  `src/data/projects.ts`; the project page renders `ArchitectureDiagram`.

## Icon system

`src/components/shared/tech-icon.tsx` maps technology names (as written in data files)
to either a `simple-icons` brand mark or a `lucide-react` glyph. AWS and Azure services
use neutral glyphs tinted with the provider colour because those marks are not
available in `simple-icons`. Brand marks are rendered once per page as SVG `<symbol>`
elements by `TechIconSprite` (mounted in the root layout) and referenced with `<use>`,
which keeps the HTML small when a logo repeats across sections and diagrams. Brand
colours too dark for the dark theme fall back to the foreground colour. Inside
diagrams, pass `position={{ x, y, size }}` so SVG geometry attributes are used.
A unit test requires every listed technology to have an `ICONS` entry; unknown names
fall back to a generic glyph.

## SEO and metadata

- Global metadata and canonical URL in the root layout; per-page `generateMetadata` for
  case studies and blog.
- JSON-LD: `Person` and `WebSite` globally, `TechArticle` on case studies,
  `BlogPosting` on posts. Serialization escapes `<`.
- Open Graph images are prerendered at build time with the default bundled font, so no
  network access or font files are needed at runtime.
- `NEXT_PUBLIC_SITE_URL` drives `metadataBase`, sitemap and robots absolute URLs.

## Security

| Layer        | Control                                                                                                                                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App headers  | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation, payment, usb disabled), `Cross-Origin-Opener-Policy: same-origin`; `X-Powered-By` removed |
| Edge         | HSTS and CSP are intentionally configured at the reverse proxy or platform (see [deployment](deployment.md))                                                                                                                                                     |
| Runtime      | Non-root uid 1001, read-only root filesystem, all capabilities dropped, `no-new-privileges`, no npm/npx/corepack in the image                                                                                                                                    |
| Data         | No cookies, forms, user input or server secrets; configuration is public build-time values                                                                                                                                                                       |
| Supply chain | Frozen lockfile, pnpm `allowBuilds` allow-list, pinned dependency overrides, CI `pnpm audit`, Trivy image scan, SHA-pinned actions, Dependabot                                                                                                                   |

### pnpm workspace configuration

`pnpm-workspace.yaml` holds:

- `allowBuilds`: the only packages allowed to run install scripts (`esbuild` for MDX
  compilation, `sharp` for image optimization, `unrs-resolver` for the ESLint import
  resolver). pnpm blocks all others.
- `overrides`: security patches for transitive dependencies, constrained to each
  package's current major version so behaviour does not change.
- `auditConfig.ignoreGhsas`: accepted `pnpm audit` exceptions. They exist because the
  vulnerable packages (`toml@3` via `remark-mdx-frontmatter`, and `uuid@9` via
  `mdx-bundler`) are reachable only at build time through `@content-collections/mdx`
  -> `mdx-bundler`, process repository-owned MDX only, and have no fix within the
  supported major version. The `toml` advisories concern TOML front matter, which is
  not used (posts use YAML); the `uuid` advisory requires a caller-supplied buffer,
  which is not used. Review the list whenever `@content-collections/mdx` is upgraded
  and remove exceptions that are no longer needed.

## Build, container and CI

| Item       | Detail                                                                                                                                                                                                                                                                                              |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dockerfile | `node:24-alpine`; stages `deps` (frozen install, cache mount), `build` (`pnpm build`, `NEXT_PUBLIC_*` build args), `runtime` (standalone server, uid 1001, `HEALTHCHECK` on `/api/health`, `CMD node server.js`)                                                                                    |
| Compose    | Builds with the same args, `read_only: true`, tmpfs for `/tmp` and `/app/.next/cache`, `cap_drop: ALL`, `no-new-privileges`, healthcheck, `restart: unless-stopped`                                                                                                                                 |
| CI jobs    | `quality` (install, lint, typecheck, format:check, unit tests, build, Playwright; report uploaded on failure), `audit` (`pnpm audit --prod --audit-level=high`), `container` (needs `quality`; buildx build, smoke test as read-only non-root container, Trivy HIGH/CRITICAL with `ignore-unfixed`) |
| CI hygiene | Triggers on push to `main`, pull requests and manual dispatch; `contents: read`; concurrency group cancels superseded runs; actions pinned to SHAs                                                                                                                                                  |
| Dependabot | npm weekly (framework and dev-tool groups), GitHub Actions monthly, Docker monthly                                                                                                                                                                                                                  |

CI does not publish images or deploy.

## Testing

| Layer      | Location     | Scope                                                                                                                                                                                                                                                                                                                                                  |
| ---------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unit       | `tests/unit` | Data integrity (exact supplied metrics and outcomes, unique slugs and indices, registered diagrams, icon coverage, no placeholder links), helpers (contact, social, slug, reading time, headings), guard against template-author content                                                                                                               |
| End-to-end | `tests/e2e`  | Production build via Playwright (Chromium): routes and case studies, navigation, contact hrefs, theme persistence, mobile menu, no horizontal overflow at 375/390/768/1280/1440/1920 px in light and dark, axe WCAG A/AA serious/critical on `/`, a case study and `/blog`, console and hydration errors, sitemap, robots, health and security headers |

Playwright starts `pnpm start --port 3200` unless `E2E_BASE_URL` is set, in which case
it targets that deployment.

## Known limitations

- Next.js 16.x logs `Error: Internal: NoFallbackError` for unknown `/projects/*` and
  `/blog/*` slugs when `dynamicParams = false`. Responses are correct 404s.
- `next start` warns when `output: "standalone"` is configured; it still works for
  local and e2e use. The container uses `node server.js`.
- The footer year is computed at build time.
- `package.json` declares `engines.node >= 20.9.0` (the Next.js minimum), while the
  project is developed, built and tested on Node 24 (`.nvmrc`, Dockerfile, CI).
