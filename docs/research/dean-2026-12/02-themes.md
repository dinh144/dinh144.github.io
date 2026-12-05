# dean rebuild research 2/3: borrowable themes and effects (2026-12-05)

Subagent report (Claude Sonnet, read-only research). VERIFIED = opened/queried by the agent; INFERRED = not.

## Summary
1. Keep @blog/core, borrow components/effects only; do not adopt a theme. None of the 8 checked themes has Vietnamese i18n or the notes + series + prefs-contract model (VERIFIED).
2. Free and maintained: GSAP (free incl. commercial), Motion (MIT), Lenis (MIT), OGL (Unlicense, last release Jan 2025), native View Transitions (already in Astro).
3. Read, don't adopt: AstroPaper (MIT) for notes/typography conventions; devosfera (MIT, AstroPaper + cursor glow + gallery) for effect ideas.
4. Avoid/watch: React Bits (MIT + Commons Clause), Aceternity Pro (paid), Unicorn Studio free plan (non-commercial, watermark).
5. Not reached: Vietnamese fonts inside theme demos, Magic UI / shadcn registry licence pages, Aceternity free-tier licence.

## 1. Themes (gh api, 2026-12-05)

| Theme | Licence | Last push / release | Astro | i18n | Fit |
|---|---|---|---|---|---|
| [AstroPaper](https://github.com/satnaing/astro-paper) 5.2k★ | MIT | 2026-12-04 / v7.2.1 | ^7.4.12, Tailwind 4, Pagefind | none in tree | minimal, not premium |
| [Astro Cactus](https://github.com/chrismwilliams/astro-theme-cactus) 1.7k★ | MIT | 2026-11-01 / v8.3.0 | 7.3.2, Pagefind | none; separate notes feed | closest to our notes model, monolingual |
| [Retypeset](https://github.com/radishzzz/astro-theme-retypeset) 716★ | MIT | 2026-12-05 / v1.0.0 | ^7.4.14 | real `[...lang]` routing, 11 locales, no vi | best i18n architecture to read; typography-first |
| [Firefly](https://github.com/CuteLeaf/Firefly) 2.5k★ | MIT | 2026-11-28 | 7.4.13 | several, no vi; Noto Sans SC only | feature-heavy anime styling, hard to port |
| [astro-devosfera](https://github.com/0xdres/astro-devosfera) 194★ | MIT | 2026-12-03 / v2.0.0 | ^7.4.12 | `src/i18n/ui.ts`, no vi | AstroPaper fork: cursor glow, lightbox |
| [astro-whono](https://github.com/cxro/astro-whono) 178★ | MIT | 2026-11-24 / v0.6.0 | ^7.4.12 | not found | minimal two-column |
| [astro-modular](https://github.com/davidvkimball/astro-modular) 244★ | MIT | 2026-12-02 / 1.1.14 | 7.4.0 | not checked | Obsidian workflow |
| [Dante](https://github.com/JustGoodUI/dante-astro-theme) | GPL-3.0 | 2026-11-20 / 2.1.0 | ^7.3.5 | not checked | GPL: skip |

Rejected: astro-theme-pure (Astro 6.4.8), Twilight (Astro 5.18), Astro Kami (4★). No theme has series or a reading-mode/reduced-motion contract. Wholesale adoption would mean rebuilding vi, series and the motion contract on a foreign layout: not worth it. Port = copy CSS/typography tokens into a new `apps/<concept>` started from `apps/base` (hours per component).

## 2. Components and effects

| Source | Licence | Maintenance | Astro fit | Reduced motion |
|---|---|---|---|---|
| [GSAP](https://gsap.com/pricing/) + ScrollTrigger, SplitText | free incl. commercial ("Standard no-charge", VERIFIED) | 3.15.1, 2026-11-30 | plain JS `<script>` | manual: `gsap.matchMedia()` or gate on `motionAllowed()` (INFERRED) |
| [Motion](https://github.com/motiondivision/motion) | MIT | 15.0.1, 2026-12-04 | vanilla `animate/scroll/inView` (INFERRED) | `reducedMotion` config ([docs](https://motion.dev/docs/react-accessibility), VERIFIED) |
| [Lenis](https://github.com/darkroomengineering/lenis) | MIT | 1.3.30, 2026-12-01 | plain JS | `respectReducedMotion` default true, live (VERIFIED) |
| [OGL](https://github.com/oframe/ogl) | Unlicense | 1.0.11, 2025-01 | small WebGL | manual |
| [three.js](https://www.npmjs.com/package/three) | MIT | 0.187.0, 2026-10-30 | plain JS | manual |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT | 2026-12-01 | React island (INFERRED) | not checked |
| [React Bits](https://github.com/DavidHDev/react-bits) | MIT + Commons Clause (VERIFIED) | 2026-12-03 | React island | not checked |
| [Aceternity UI](https://ui.aceternity.com/pricing) | paid all-access 169 USD/yr or 199 lifetime | not checked | React + Tailwind | not checked |
| [Unicorn Studio](https://www.unicorn.studio/terms) | free plan non-commercial + watermark (VERIFIED) | react 2.4.0, 2026-10 | remote scene | weak for static mode |
| [Rive](https://www.npmjs.com/package/@rive-app/canvas) / [dotLottie](https://www.npmjs.com/package/@lottiefiles/dotlottie-web) | MIT | 2026-12 / 2026-11; WASM ~7 MB unpacked | canvas | pause manually |
| [Codrops](https://github.com/codrops) | varies per demo | n/a | plain JS/GLSL | manual |
| Astro View Transitions | MIT | core | native | INFERRED |

## 3. Recommendation: keep @blog/core, borrow components
Top 5:
1. GSAP + ScrollTrigger + SplitText for headline/scroll reveals, behind `motionAllowed()`, `kill()` on `prefs:change`; test SplitText on Vietnamese diacritics.
2. Lenis smooth scroll; `destroy()` in reading mode.
3. OGL (or small three.js) shader/particle hero as one lazy island with a static CSS fallback; Codrops for shader ideas (licence per demo).
4. Retypeset typography/layout + AstroPaper notes conventions (tokens only); read Retypeset's `src/i18n/path.ts`.
5. Native View Transitions (`ClientRouter`), off in reading mode.

Optional: Motion `animate`/`inView` for micro-interactions; devosfera cursor glow (read source first). Skip React Bits / Magic UI (React island, Commons Clause), Aceternity Pro, Unicorn Studio.

Not checked: contrast and 44 px targets in themes, Lighthouse, rendered Vietnamese diacritics in demos.
