# dean logo (animated)

Decided with the owner on 2026-12-06 (replacing the 2026-11-10 gallery Cloud): the logo is our own
**"Think-Node"** bot on the [Open Bot Avatar](https://github.com/dominikscholz/open-bot-avatar) engine (MIT): a
lopsided three-bump vermilion cloud (AI + Cloud) with a floating ink thought orb, and the full state catalogue from
the avatar libraries we surveyed. Research: session reports, concept images by Codex and agy (concept "b4").

The logo itself lives in `packages/core`:

- `src/brand/dean.json`: our own outline (validated with the library's `validateAvatar`).
- `src/brand/vendor/open-bot-avatar/`: unmodified MIT copy of the library core (`VERSION` = upstream commit). It
  gives the volume, breathing, wander, blinks, eye placement and pointer gaze.
- `src/brand/deanframe.ts`: pure renderer, `(definition, state, time, gaze, theme) -> SVG string`, built on the
  library's `avatarFrame()`: our eye layer, body pose and decor, 23 expressions (`EXPRESSIONS`) and 18 actions
  (`ACTIONS`), bilingual labels in `STATE_LABELS`. Ideas come from the libraries surveyed (Open Mascot Studio,
  BoopFace, Blob Atelier, Zeeli agent-avatar, bloub); written from scratch, no constants copied. Colours:
  vermilion `#D13B19` body and ink eyes on both themes; the thought orb (`ORB`) is ink on light pages and `#E8E8E7`
  on dark ones, floats, blinks while thinking and sinks when sleepy or asleep. Glasses and an outline exist as options
  but are off. `deanFavicon()` = a vermilion rounded square with the white bot, ink eyes and the ink orb.
- `src/brand/logo.ts` (`@blog/core/brand/logo`): `deanStill()` and `deanFaviconHref()` for server-side use.
- `src/components/DeanLogo.astro` + `src/client/dean-logo.ts`: the header logo (see those files for the states and
  the motion contract).

This folder only holds the preview tools:

- `render-states.ts <outdir>`: one still SVG per state plus favicons.
- `demo-entry.ts` → bundle inlined in `dean-all.html`: standalone demo that plays all 41 states with their names
  (`window.renderAt(t)`, `window.TOTAL`).
