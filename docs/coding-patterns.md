# Coding patterns

Conventions used across the codebase and step-by-step recipes for common changes.
Rules about what content may be stated are in [AGENTS.md](../AGENTS.md).

## Principles

| Principle                     | In practice                                                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Content is data               | Personal content lives in `src/data/*.ts`, typed by `src/types/portfolio.ts`. Components receive it and render it.              |
| Derive, do not duplicate      | "Demonstrated" technologies, navigation, featured project and neighbours are computed by `src/lib` helpers from the data.       |
| Hide, do not fake             | Missing or invalid optional values (social, repository, documentation URLs) cause the UI element to disappear; no placeholders. |
| Pure helpers, thin components | Logic lives in `src/lib` and is unit tested; components stay presentational.                                                    |
| Server first                  | Server Components by default; client components only for state, effects or browser APIs.                                        |
| Tokens over literals          | Colours, borders and diagram strokes come from CSS tokens, so both themes work.                                                 |

## Content integrity

- Never invent client names, scale, metrics, repository links, certification providers
  or dates. Only state outcomes the owner supplied. Leave `outcome`, `repositoryUrl` and
  `documentationUrl` undefined when there is nothing to say.
- Describe approach and reasoning in case studies, not fabricated results.
- Diagrams are labelled "Representative architecture" (the frame renders the label and
  a disclaimer). Do not add IP addresses, account IDs, hostnames or credentials.
- Certifications list titles only until verified providers and dates are supplied.
- The supplied metrics and outcomes are asserted by `tests/unit/data.test.ts`; update
  data and test together, and only with owner-provided figures.

## Components and styling

- Use `@/` imports. Keep one exported component per file where practical; name files in
  kebab-case.
- Compose classes with `cn()` (`src/lib/utils.ts`). The Prettier Tailwind plugin sorts
  classes in `cn()` and `cva()` calls; run it on files you edit.
- Use semantic tokens defined in `src/app/globals.css`: `bg-background`,
  `text-foreground`, `text-muted-foreground`, `text-subtle-foreground`, `border-border`,
  `text-brand`, `bg-surface`, `fill-diagram-*`, `stroke-diagram-*`. Add a new token in
  both the light and dark blocks if one is needed.
- Wrap each homepage block in `Section` for consistent eyebrow, heading and landmark
  labelling.
- Decorative icons get `aria-hidden`. Interactive elements need visible focus and an
  accessible name. Keep text contrast at WCAG AA in both themes.
- Respect `prefers-reduced-motion`; animation must convey nothing that is not also in
  static form.
- Use `formatDate()` for dates; it formats in UTC so server and client output match.

## Naming and layout

| Kind         | Location                                             | Example                            |
| ------------ | ---------------------------------------------------- | ---------------------------------- |
| Route        | `src/app/<route>/page.tsx`                           | `src/app/projects/[slug]/page.tsx` |
| Home section | `src/components/sections/<name>.tsx`                 | `work.tsx` exports `WorkSection`   |
| Shared UI    | `src/components/shared`, `layout`, `projects`, `mdx` | `tech-icon.tsx`                    |
| Diagram      | `src/components/architecture/<key>.tsx`              | `observability.tsx`                |
| Helper       | `src/lib/<topic>.ts`                                 | `social.ts`                        |
| Content      | `src/data/<topic>.ts`                                | `experience.ts`                    |
| Test         | `tests/unit/*.test.ts`, `tests/e2e/*.spec.ts`        | `lib.test.ts`                      |

## Recipes

### Edit existing content

Change the value in `src/data/*`. Run `pnpm test` (exact-value assertions may need an
intentional update) and `pnpm build`. Run `pnpm test:e2e` if layout could change.

### Add a technology

1. Add the name to a category in `src/data/skills.ts` (and to a case study's
   `technologies` if it was demonstrated there; the "demonstrated" marker is derived).
2. Add an entry to `ICONS` in `src/components/shared/tech-icon.tsx`:
   - Brand mark: import `siXxx` from `simple-icons` and use `brand(siXxx)`.
   - No suitable brand mark (or not redistributable): use `glyph(LucideIcon, color?)`.
3. `pnpm test`. The icon-coverage test fails if the name has no entry. Names must match
   exactly between data and `ICONS`.

### Adding a case study and diagram

1. Add the key to `DiagramKey` in `src/types/portfolio.ts`.
2. Create `src/components/architecture/<key>.tsx` exporting
   `<Name>Diagram({ className })`, built from `DiagramFrame`, `Boundary`, `Node` and
   `Edge`. Provide:
   - `title`, `description` and a `components` list (used for the `<title>`/`<desc>`
     read by assistive technology);
   - `viewBox` and a `minWidth` that keeps text legible (typically 700 to 800 for a
     960-wide viewBox);
   - `Node` `icon` values that exist in `ICONS`, or a lucide `glyph`.
     Keep coordinates on a consistent grid, route edges orthogonally with the
     `points` array, set `flow` only on the primary request or data path and `dashed` on
     control-plane or asynchronous paths. Use `<Edge arrow="none" />` for undirected
     links. For sequential, text-heavy flows consider responsive HTML like
     `delivery-pipeline.tsx` instead of SVG.
3. Register it in `diagrams` in `src/components/architecture/registry.tsx`.
4. Append a `CaseStudy` to `projects` in `src/data/projects.ts`:
   - unique `slug` (becomes `/projects/<slug>`) and unique two-digit `index` (controls
     order and numbering);
   - `discipline`, `overview`, `challenge`, `focus`, `technologies`, `approach`,
     `decisions` (title and body), `securityReliability`;
   - `outcome` only if supplied; `repositoryUrl` and `documentationUrl` only if real
     and public; `featured: true` on at most one study.
5. Update tests: the project count and index expectations in
   `tests/unit/data.test.ts`. The e2e suite iterates `projects`, so the new page, its
   diagram and the sitemap entry are covered automatically.
6. Verify at 375 px and 1280 px in both themes: the diagram should scroll inside its
   frame with no page-level horizontal overflow.

Static params, the sitemap, Open Graph image and home grid are all driven by
`src/data/projects.ts`; no route changes are needed.

### Add a blog post

1. Create `content/blog/<slug>.mdx` with front matter (see
   [content/blog/README.md](../content/blog/README.md)). `category` must be one of
   `BLOG_CATEGORIES`; `publishedAt` is `YYYY-MM-DD`.
2. Use `##` and `###` for headings (they feed the table of contents and anchors).
   Fenced code blocks may carry `title="main.tf"` for a filename header.
3. Set `draft: true` while writing. Drafts are excluded from the listing, routes,
   sitemap and navigation.
4. Only publish approved articles; state nothing that is not verified.
5. `pnpm build`. The first published post enables the Blog nav link and sitemap
   entries and makes `/blog` indexable.

To add a category, extend `BLOG_CATEGORIES` in `content-collections.ts` (and the
supported list in `content/blog/README.md`).

### Add a homepage section

1. Create `src/components/sections/<name>.tsx` using `Section` with a unique `id`.
2. Add its content to `src/data` with types in `src/types/portfolio.ts`.
3. Compose it in `src/app/page.tsx` in order.
4. If it should appear in navigation, add `{ label, href: "/#<id>" }` to
   `src/data/navigation.ts`.
5. Extend `tests/e2e/home.spec.ts` with the new section.

### Add a route

Add `page.tsx` under `src/app`, set `generateMetadata` with a canonical URL, and add the
URL to `src/app/sitemap.ts` and the e2e route lists. Use `dynamicParams = false` and
`generateStaticParams` for finite dynamic segments.

### Add a UI primitive

Use the shadcn/ui CLI (configured in `components.json`; aliases `@/components/ui`,
`@/lib/utils`) or write it by hand in `src/components/ui`. Adapt to the design tokens;
do not introduce a second styling system.

### Add or change an environment variable

1. Prefix with `NEXT_PUBLIC_` only if it must reach the browser or be inlined at build.
2. Read it in one place (`src/data/site.ts` or `src/data/profile.ts`), validate it, and
   provide a safe fallback.
3. Document it in `.env.example`, the README, and pass it through as a build arg in the
   `Dockerfile` and `compose.yaml`. Values are inlined at build time, so containers
   must be rebuilt to change them.
4. Do not store secrets in `NEXT_PUBLIC_*` variables; they are public.

## Testing patterns

- Unit tests are plain Vitest in a Node environment; `@/` and `content-collections`
  aliases are configured in `vitest.config.mts`. `pnpm test` generates content types
  first.
- E2E tests import `test` and `expect` from `tests/e2e/fixtures.ts`, which fails any
  test that logs a console error or hydration warning.
- Prefer role and label selectors; keep assertions about content tied to the data
  modules rather than copied strings.
- Add overflow or axe coverage by extending `ROUTES` or `VIEWPORTS` in
  `tests/e2e/quality.spec.ts`.

## Dependencies and supply chain

- Add dependencies with `pnpm add`; commit `pnpm-lock.yaml`. Packages needing install
  scripts must be added to `allowBuilds` in `pnpm-workspace.yaml` deliberately.
- Run `pnpm audit --prod --audit-level=high`. Do not extend `auditConfig.ignoreGhsas`
  without a comment that explains reachability and why no fix is available.
- Keep GitHub Actions pinned to a full commit SHA with a version comment.

## Commit conventions

Conventional Commits: `feat`, `fix`, `chore`, `docs`, `test`, `style`, `perf`, `build`,
`refactor`, `ci`. One logical change per commit. Run the quality gates first.
