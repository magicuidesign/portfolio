# Haider · Senior DevOps & Platform Engineer — Portfolio

Personal portfolio site for Haider, a Senior DevOps & Platform Engineer. It presents
professional experience, six infrastructure case studies with architecture diagrams, a
technology inventory, engineering principles, credentials and contact details, plus an
MDX blog that stays hidden until the first article is published. The site is built with
Next.js (App Router), is statically generated, and ships as a hardened container image
or as a standard Vercel deployment.

## Features

- Single-page home (hero, impact, about, work, experience, technology, philosophy,
  credentials, contact) and six statically generated case studies at
  `/projects/[slug]`.
- Typed content layer: all personal content lives in `src/data/*` against the types in
  `src/types/portfolio.ts`. Components never hardcode content.
- Responsive architecture diagrams built from server-rendered SVG primitives, themed
  through `--diagram-*` tokens, with accessible titles and descriptions.
- Light, dark and system themes (`next-themes`), AA contrast, skip link, keyboard
  navigable.
- MDX blog (`content-collections`) with categories, tags, reading time, table of
  contents, drafts and client-side Shiki highlighting. Hidden from navigation and the
  sitemap while empty.
- SEO: metadata, JSON-LD (`Person`, `WebSite`, `TechArticle`, `BlogPosting`), sitemap,
  robots, manifest, generated Open Graph images.
- Brand logos from `simple-icons` (CC0), emitted once per page as an SVG sprite.
- `/api/health` liveness endpoint, security headers, `output: "standalone"` build.
- Production Dockerfile (non-root, read-only-compatible), Compose file, CI workflow.

## Stack

| Area      | Choice                                                                      |
| --------- | --------------------------------------------------------------------------- |
| Framework | Next.js 16.5 (App Router), React 19, TypeScript (strict)                    |
| Styling   | Tailwind CSS v4, CSS-first config in `src/app/globals.css` (oklch tokens)   |
| UI        | shadcn/ui primitives (`button`, `accordion`), `lucide-react`, `next-themes` |
| Content   | `content-collections` + MDX, `remark-gfm`, Shiki                            |
| Icons     | `simple-icons` brand marks, `lucide-react` glyphs                           |
| Tooling   | pnpm 11, Node 24, ESLint 9, Prettier, Vitest, Playwright                    |

## Quick start

Requirements: Node 24 (see `.nvmrc`) and pnpm 11 (pinned by the `packageManager`
field; enable with `corepack enable`).

```bash
nvm use                    # Node 24
corepack enable
pnpm install --frozen-lockfile
cp .env.example .env.local # optional, see Configuration
pnpm dev                   # http://localhost:3000
```

## Scripts

| Script               | Command                                     | Purpose                                                |
| -------------------- | ------------------------------------------- | ------------------------------------------------------ |
| `pnpm dev`           | `next dev`                                  | Development server                                     |
| `pnpm build`         | `next build`                                | Production build (standalone output)                   |
| `pnpm start`         | `next start`                                | Serve the production build locally                     |
| `pnpm lint`          | `eslint`                                    | Lint                                                   |
| `pnpm lint:fix`      | `eslint --fix`                              | Lint and autofix                                       |
| `pnpm content:build` | `content-collections build`                 | Regenerate `.content-collections/` from `content/blog` |
| `pnpm typecheck`     | `content-collections build && tsc --noEmit` | Type check (generates the content types first)         |
| `pnpm format`        | `prettier --write .`                        | Format the repository                                  |
| `pnpm format:check`  | `prettier --check .`                        | Verify formatting (used in CI)                         |
| `pnpm test`          | `content-collections build && vitest run`   | Unit tests                                             |
| `pnpm test:e2e`      | `playwright test`                           | End-to-end tests against the production build          |

## Configuration

Configuration is public and build-time only. `NEXT_PUBLIC_*` values are inlined into
the bundle, so changing them requires a rebuild (for Docker, rebuild with new build
args). Copy `.env.example` to `.env.local` for local use; never commit `.env` files.

| Variable                   | Required   | Behaviour                                                                                                                                 |
| -------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Production | Canonical origin for metadata, sitemap, robots and JSON-LD. Defaults to `http://localhost:3000`. Invalid values fall back to the default. |
| `NEXT_PUBLIC_GITHUB_URL`   | No         | GitHub profile URL. When unset or not an absolute http(s) URL, every GitHub link is hidden.                                               |
| `NEXT_PUBLIC_LINKEDIN_URL` | No         | LinkedIn profile URL. Same behaviour as above.                                                                                            |

Set a real `NEXT_PUBLIC_SITE_URL` for every production build; otherwise canonical
URLs, the sitemap and Open Graph URLs point at `localhost`.

## Editing content

| What                          | Where                                                  |
| ----------------------------- | ------------------------------------------------------ |
| Identity, contact, about copy | `src/data/profile.ts`                                  |
| Impact metrics                | `src/data/metrics.ts`                                  |
| Employment history            | `src/data/experience.ts`                               |
| Case studies                  | `src/data/projects.ts`                                 |
| Technology inventory          | `src/data/skills.ts` (and an `ICONS` entry, see below) |
| Principles                    | `src/data/principles.ts`                               |
| Certifications, education     | `src/data/certifications.ts`, `src/data/education.ts`  |
| Navigation                    | `src/data/navigation.ts`                               |
| Site URL, locale              | `src/data/site.ts` (URL comes from the environment)    |
| Blog posts                    | `content/blog/*.mdx`                                   |

Rules that apply to every content change:

- Do not invent client names, scale, metrics, repository links, certification
  providers or dates. State only outcomes that were supplied by the owner.
- Architecture diagrams are labelled "Representative architecture" and must not
  contain IP addresses, account IDs or credentials.
- Social, repository and documentation URLs are optional; leave them unset rather than
  using placeholders. Invalid or missing URLs are hidden automatically.

Adding a technology to `src/data/skills.ts` or to a case study requires a matching
entry in the `ICONS` map in `src/components/shared/tech-icon.tsx`; a unit test fails
otherwise. Adding a case study or diagram is described in
[docs/coding-patterns.md](docs/coding-patterns.md#adding-a-case-study-and-diagram).

### Blog posts

Add an `.mdx` file under `content/blog/`; the file name is the URL slug. Front matter
is validated at build time against the schema in `content-collections.ts` (title,
summary, publishedAt, optional updatedAt, category from a fixed list, tags, optional
image, draft). The Blog link and sitemap entries appear automatically once one
non-draft post exists. Full authoring instructions are in
[content/blog/README.md](content/blog/README.md).

## Quality gates

Run before every commit (CI runs the same checks):

```bash
pnpm lint
pnpm typecheck
pnpm format:check
pnpm test
pnpm build
pnpm test:e2e   # after pnpm build; required for UI changes
```

Playwright runs against the production build (`pnpm start` on port 3200). Set
`E2E_BASE_URL` to test a running deployment or container instead. First-time setup:
`pnpm exec playwright install chromium`.

Do not run `pnpm format` as part of routine checks unless you intend to reformat the
whole working tree; use `pnpm format:check` or `npx prettier --write <paths>`.

## Deployment

Nothing is deployed automatically: CI builds, tests and scans, but does not push
images or deploy. Supported targets:

| Target                  | Summary                                                              |
| ----------------------- | -------------------------------------------------------------------- |
| Vercel                  | Import the repository, set the three `NEXT_PUBLIC_*` variables.      |
| Docker / Compose        | `docker compose up --build`; health check on `/api/health`.          |
| Linux host behind Nginx | Container on `127.0.0.1:3000`, Nginx terminates TLS (Let's Encrypt). |

Details, an Nginx server block and the CSP/HSTS guidance are in
[docs/deployment.md](docs/deployment.md).

## Documentation

| Document                                             | Contents                                                   |
| ---------------------------------------------------- | ---------------------------------------------------------- |
| [AGENTS.md](AGENTS.md)                               | Canonical guidance for contributors and coding agents      |
| [CLAUDE.md](CLAUDE.md)                               | Claude Code notes (defers to AGENTS.md)                    |
| [docs/architecture.md](docs/architecture.md)         | Rendering model, data flow, routes, diagrams, security, CI |
| [docs/folder-structure.md](docs/folder-structure.md) | Annotated repository tree                                  |
| [docs/coding-patterns.md](docs/coding-patterns.md)   | Conventions and step-by-step recipes                       |
| [docs/deployment.md](docs/deployment.md)             | Vercel, Docker, Nginx, CSP, operations                     |
| [content/blog/README.md](content/blog/README.md)     | Blog authoring                                             |

## Known limitations

- On Next.js 16.x, requests to unknown `/projects/*` or `/blog/*` slugs log
  `Error: Internal: NoFallbackError` on the server because `dynamicParams = false`.
  Responses are correct 404s; the log line is upstream noise.
- `next start` prints a warning because `output: "standalone"` is set. It works for
  local use and the e2e suite; the container runs `node server.js` instead.
- The footer year is computed at build time. Rebuild or redeploy at least yearly.

## Acknowledgements and license

This site is derived from the MIT-licensed
[Magic UI portfolio template](https://github.com/dillionverma/portfolio) by Dillion
Verma. The original copyright notice in [LICENSE](LICENSE) must be retained in all
copies and substantial portions of the software. Brand logos are from
[simple-icons](https://simpleicons.org) (CC0); UI primitives follow the
[shadcn/ui](https://ui.shadcn.com) patterns.
