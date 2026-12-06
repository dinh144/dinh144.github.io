# dean blog (dinh144.github.io)

Bilingual personal dev blog: Vietnamese at the root, English under `/en/`. One content store, one core package and
one theme, `apps/dean` ("Press-room ledger"), served at the site root. The design lab that picked it (four other
themes and a hub) was removed on 2026-12-06 and lives in the git tag `lab-final-2026-12`; old `/lab/...` links are
redirected by the 404 page.

## Map
- `content/` – the only content. `posts/{vi,en}/<slug>.md` (same slug = same post), `series/<id>.yml`,
  `pages/{vi,en}/about.md`, `media/` (CMS uploads, served at `/media/`). New English posts arrive from the owner's private Obsidian vault through the Enveloppe plugin (pull requests into `content/posts/en/`).
- `packages/core` (`@blog/core`) – schema, collections, i18n strings, routes/paths, post queries, RSS, OG images,
  Markdown pipeline (KaTeX + dual Shiki), client preferences + sound, the dean logo (`brand/`: own "Think-Node" bot on Open Bot Avatar + 41 states), and shared components
  (Seo, PrefsInit, Giscus, Analytics, Search, DeanLogo). Themes import from here; they never duplicate it.
- `apps/dean` – the site: every route at `/`; `public/media` links to `content/media`. A new theme starts as a copy of it.
- `docs/research/dean-2026-12/` – the research behind the dean design.
- `scripts/build-all.mjs` – builds `apps/dean` and assembles `dist/` for GitHub Pages.
- `scripts/verify-theme.mjs` – build + screenshot + contract checks for one theme (see the verify-theme skill).
- `tools/claude/` – committed copy of the Claude Code harness (agents, skills, settings); `scripts/setup-claude.sh`
  installs it into `.claude/`.

## Commands (run from the repo root)
- Install: `pnpm install` (in the sandbox add `--store-dir "$TMPDIR/pnpm-store"` and `npm_config_cache=$TMPDIR/npm-cache`)
- Dev one theme: `pnpm --filter <app> dev` · build one: `pnpm --filter <app> build`
- Build everything: `pnpm build` → `dist/`
- Verify a theme: `node scripts/verify-theme.mjs <app>` → `apps/<app>/.verify/`
- Type check: `pnpm --filter <app> check` (works with the `@emnapi/runtime` override in pnpm-workspace.yaml)

## Rules
- Fonts must include the Google Fonts `vietnamese` subset; self-host with @fontsource. Test ệ ữ ặ ở large.
- Motion contract: effects start only when `motionAllowed()` (from `@blog/core/client/preferences`) is true and
  stop on `prefs:change`. Reading mode and `prefers-reduced-motion` give a fully static page. Content renders
  before any effect loads. Sound only via `@blog/core/client/sound`, off by default.
- Accessibility floor: real links/buttons, visible focus, 44 px targets, 4.5:1 text contrast in light and dark.
- Every page works in both languages; untranslated posts fall back to Vietnamese (English-only notes to English) with a notice.
- Verify with screenshots before calling UI work done.
- Code, comments and commit messages in English; site copy in Vietnamese and English.
- Lab analytics stay off (`PUBLIC_ANALYTICS` unset). Giscus ids live in `packages/core/src/site.ts`.
