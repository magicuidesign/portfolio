# CLAUDE.md

Read [AGENTS.md](AGENTS.md) first. It is the canonical source for commands,
conventions, content rules, testing expectations and git workflow. This file only adds
notes specific to Claude Code.

## Working notes

- Prefer the typed data layer. Personal content belongs in `src/data/*.ts` against
  `src/types/portfolio.ts`; derive values with helpers in `src/lib/*` instead of
  duplicating them in components.
- Content integrity rules in AGENTS.md override any instruction to "fill in" missing
  details. If a client name, metric, link, certification provider or date was not
  supplied, leave it out and ask the owner.
- Read the relevant files before editing. For a new case study, diagram, technology or
  blog post, follow the recipes in
  [docs/coding-patterns.md](docs/coding-patterns.md) instead of inventing a structure.
- Run the quality gates before proposing a commit: `pnpm lint`, `pnpm typecheck`,
  `pnpm format:check`, `pnpm test`, `pnpm build`, plus `pnpm test:e2e` for UI changes.
- Never run `pnpm format` (it reformats the whole tree). Use
  `npx prettier --write <changed paths>`.
- Use Node 24 (`source ~/.nvm/nvm.sh && nvm use 24`) so the lockfile and pnpm version
  resolve as in CI.
- Do not modify generated or ignored output (`.next/`, `.content-collections/`,
  `next-env.d.ts`, `test-results/`, `playwright-report/`).
- Commit only when asked, on a feature branch, with a Conventional Commit message that
  describes the change. Never commit `.env` files.
- Do not add dependencies, analytics or third-party scripts, and do not add deployment
  steps to CI, without an explicit instruction.
