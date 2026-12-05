# dean rebuild research 3/3: build and judge toolchain (2026-12-05)

Subagent report (Claude Sonnet, read-only research). Claims marked VERIFIED were opened by the agent; INFERRED were not.

## Summary
1. Little is new since 2026-11-15: impeccable's 4 Dec releases (Loop, `impeccable designer`), Chrome DevTools MCP 1.13 (13 Nov), Astro 7.4.x patches. No Nov/Dec news reachable for design generators.
2. Best free judge stack = deterministic evidence (`impeccable detect <url>`: 62 rules, exit 2, `--json`; Lighthouse via chrome-devtools MCP; axe) + cross-family LLM judges (Claude + Gemini/agy + Codex) on a fresh binary rubric. Single LLM judges are unreliable (WebDevJudge), so rubric and multiple families matter more than one strong judge.
3. One new install recommended: Google's Modern Web Guidance plugin (free, steers toward modern CSS/HTML).
4. Skip: a Stitch/v0/Figma Make bake-off for stills (Claude Design and Stitch are the free ones to try), unverified third-party "design-review" skills, a custom judge product.
5. Not reached: Stitch/Figma Make/v0 changelogs after May-Aug, Claude Design status in Dec, the official Awwwards page (snippet only).

## 1. What is new
- **impeccable** (installed): VERIFIED 4 Dec releases: Loop 0.2.4 (live mode: pick an element in a running app, see variants, "Keep" writes to source), CLI 4.13.3 beta `impeccable designer`, Skill 4.13.2 with checksum-verified engine download. Known issue: during sign-in `detect` may print its report instead of skipping. Loop seems to need sign-in; free or not unknown (INFERRED: do not depend on Loop). README: 62 deterministic `detect` rules, `critique`, `audit`, `live`; Apache-2.0. Use only `detect`, `critique`, `audit`. https://github.com/pbakaus/impeccable/releases · https://github.com/pbakaus/impeccable
- **Modern Web Guidance** (Google Chrome): VERIFIED 200+ guides at v1.0, `legacy-scan`, vendor-reported 91% vs ~51% pass rate for unguided frontier models. Install: `claude plugin marketplace add GoogleChrome/modern-web-guidance` then `claude plugin install modern-web-guidance@googlechrome` (or `npx modern-web-guidance@latest install`). Defaults to Baseline "Widely available". Pushes toward View Transitions, scroll-driven animations, `popover`, `@starting-style` instead of JS libraries. No date on the page. https://developer.chrome.com/docs/modern-web-guidance
- **Chrome DevTools MCP**: VERIFIED v1.11-1.13 (13 Nov 2026); `lighthouse_audit` now returns failing audits with DOM nodes inline; parallel calls. Stable 1.0 since 19 May 2026. Chrome 148 "Agentic Browsing" Lighthouse category (INFERRED: skip for a blog). https://developer.chrome.com/blog/new-in-devtools-december-2026 · https://developer.chrome.com/blog/devtools-for-agents-v1
- **Astro**: VERIFIED latest astro@7.4.14 (1 Dec), fixes Fonts API fallbacks (font-swap layout shift). 7.x `astro dev --background` with agent detection and JSON logs (snippet only). Nothing new for View Transitions. Pin 7.4.x. https://github.com/withastro/astro/releases · https://astro.build/blog/astro-7/
- **Design generators** (unconfirmed for Nov/Dec): Claude Design launched 17 Apr 2026; 17 Jun update added design-system import, `/design-sync` and `/design` in Claude Code, drag-and-drop editor, nine export partners (VERIFIED: https://venturebeat.com/programming/anthropic-ships-major-claude-design-overhaul-with-design-system-imports-code-round-trips-and-a-fix-for-its-token-burning-problem/). A claim that standalone Claude Design "closes 14 Dec" appeared in search but is NOT on the cited page (https://mcp.directory/blog/claude-design-vs-stitch-vs-v0-vs-lovable-vs-figma-make-2026): unconfirmed. Google Stitch: March 2026 relaunch (canvas, DESIGN.md, MCP/SDK), Stitch Agent in May (https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/). v0 reachable from Claude Design (Aug 2026), free tier + $20/mo (secondary: https://www.aicoder.com/news/news-20260831-v0-claude-design). Figma Make: nothing newer than April 2026.

## 2. Judging a rendered page

| Layer | Tool | Free / headless Linux | Status |
|---|---|---|---|
| Anti-slop | `npx impeccable detect <url>` | Yes; needs Chrome/Chromium/Edge (`IMPECCABLE_BROWSER`); exit 0/1/2, `--json`, `--sarif` | VERIFIED https://cdn.jsdelivr.net/npm/impeccable@latest/README.md |
| Perf / a11y / SEO | chrome-devtools MCP `lighthouse_audit` + axe via installed a11y skills | Yes | VERIFIED |
| Evidence vs a reference | awwwards MCP `verify_build`, `audit_url`, `analyze_*` | Installed; evidence, not grades | VERIFIED (MCP docs) |
| Visual regression | Playwright `toHaveScreenshot` | Yes | INFERRED; only to freeze an approved round |
| LLM visual judge | fresh Claude subagent + Gemini (agy) + Codex | within owner pools | INFERRED |
| Rubric | Awwwards weights Design 40, Usability 30, Creativity 20, Content 10 | n/a | snippet of https://awwwards.com/about-evaluation; "SOTD needs ≥8.0" only third-party |

- WebDevJudge (ICLR 2026): LLM judges fall well short of human reliability on web quality; binary rubric checks beat Likert; rendered code adds signal beyond screenshots (search summary only): https://arxiv.org/html/2510.18560v1
- No maintained open-source screenshot-to-score design judge found. julianoczkowski/designer-skills `design-review` exists (Playwright at 375/768/1280) but repo not read; use as a rubric template only: https://skills.sh/julianoczkowski/designer-skills/design-review
- aislop, slop-scan, AI-SLOP Detector scan code/prose, not UI: skip.

## 3. Recommended pipeline
Principle: generators and judges are interchangeable; what matters is a fresh judge each round, a binary rubric, and both screenshots and code.
1. Brief and tokens: `create-design-md` for DESIGN.md; awwwards `create_design_brief` on 2-5 reference slugs; install Modern Web Guidance.
2. Three stills (gate 1): Claude Design (free in plan, `/design` from Claude Code); optionally Stitch for one different-family concept. Skip v0 and Figma Make.
3. Build in Astro 7.4.x with impeccable + frontend-design + awwwards `build_project`; prefer CSS scroll-driven animations and View Transitions; `astro dev --background`.
4. Screenshot with playwright-cli at 375/768/1440, light and dark, EN and VI, plus a scroll sequence.
5. Judge each round in parallel, never the builder: `impeccable detect --json` exit 0, Lighthouse a11y + best practices ≥95, awwwards `verify_build` vs the chosen reference; 3 fresh cross-family LLM judges on the same binary rubric (Awwwards weights) with screenshots + code; median ≥8 with all deterministic gates green.
6. Fix: builder gets only failing items ranked by impeccable `critique`; stop at median 8 or round 6, then gate 2.
7. Freeze: Playwright `toHaveScreenshot` baselines after owner approval.

Skip: impeccable Loop/`live`, a generator bake-off, unverified design-review skills, custom visual-diff infra, Agentic Browsing audit, WebMCP.

Not checked: post-May/Aug changes to Stitch/v0/Figma Make; Claude Design status in December; impeccable's exact npm version and whether `detect` URL mode works in this sandbox; the official Awwwards page and SOTD threshold.
