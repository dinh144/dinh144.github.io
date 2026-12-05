# dean rebuild research 1/3: visual direction (2026-12-05)

Subagent report (Claude Sonnet, read-only research). VERIFIED = opened by the agent; INFERRED = not.
Coordinator check (2026-12-05 22:30): screenshots of carterogunsola.com and /writing confirm the status bar (UT/FPS/ONLINE/LCP), ⌘K, theme buttons and the writing page as a 3D numbered booklet card ("WRITING:: N°01", big "01", title, tag, date). crl-2026.webflow.io only showed its loader in a headless screenshot.

## Summary
1. Recommended: **D2 "Press-room ledger"** (Carter Ogunsola: monochrome grey/ink, dated feed, light/dark/system flip, ⌘K, one orange accent = the cloud). Only fresh SOTD (19 Nov) built around a dated "What's new" feed plus writing.
2. Runner-up: **D4 "Indexed library"** (numbered entries, list-to-carousel; Creative Reference Library SOTD 10 Nov).
3. Huy Phan Vol.2 is a portfolio, not a notes site; its fonts (BT Glyphius, BT Grotesk) are commercial MyFonts; red #FF4949 fights orange #FF6A1A (INFERRED). Keep only grey, giant numerals, halftone as accents.
4. No Nov-Dec SOTD is a true blog. Awwwards MCP returned 403 (stale cache); Awwwards pages scraped via Firecrawl.
5. Vietnamese coverage checked through the Google Fonts css2 API (`vietnamese` block), not fonts.google.com.

## 1. New since early November
SOTD 1 Nov-5 Dec 2026 (VERIFIED https://www.awwwards.com/websites/sites_of_the_day/): Dec pda-architecture, garcy-studio, kiss-branding, casa-momo, daddy-yankee; Nov chande-bootcamp-2026, arcs-portfolio, pragen-hatlen, huxley-saga, two26-studio, artemii-lebedev-1, carter-ogunsola (19th), creative-reference-library (10th), justin-jefferson. November SOTM not announced yet.

- **Carter Ogunsola** https://carterogunsola.com/ (https://www.awwwards.com/sites/carter-ogunsola): SOTD 19 Nov, 7.51, Developer 7.7 (a11y 7.0). Astro, GSAP, WebGL, Three.js. "Built like a print shop"; elements: Writing shelf, Theme flip, Lab wheel on mobile, Studio pass lanyard. Palette #1E1E1E / #D6D6D5. Status bar, ⌘K, Light/Dark/System footer, "What's new" feed (Lab/Writing/Site/Award cards with date, title, one line), /changelog, /writing with tags. Fonts Oracle + PP Neue Montreal Mono (not Google Fonts). Reduced motion and phone behaviour not verified.
- **Creative Reference Library** https://crl-2026.webflow.io/: SOTD 10 Nov, 7.44. Webflow, GSAP, WebGL, black/white. WebGL wheel gallery, list-to-carousel transition, footer letter playground; "Index / Library (20) / About", "/V.01 (2026)", numbered markers.
- **Arc's Portfolio** https://www.arcmarumo.com/: SOTD 29 Nov, 7.26. VHS theme, keyboard carousel, timecode, B&W toggle. Gimmick; no writing section.
- Reading pages: https://joost.blog/vol-xv/ (year-grouped archive, sticky TOC that becomes a fading bar on phones; paid fonts; parchment + terracotta = avoid), https://suganthan.com/notes/scandinavian-minimalism-redesign/ (Instrument Sans, hairlines, one navy accent, 16 px, only motion = progress bar). Not opened: daverupert.com 2026 redesign, lalitm.com.
- Not reached: Awwwards MCP (403), Godly, Siteinspire, X, Bluesky.

**Google Fonts with a Vietnamese subset (VERIFIED via API):** Fraunces, Newsreader, Literata, Source Serif 4, Playfair Display, Hanken Grotesk, Inter Tight, Space Grotesk, Bricolage Grotesque, Epilogue, Archivo, Geist, Geist Mono, JetBrains Mono, IBM Plex Mono, Space Mono, Big Shoulders Display, Anton, Oswald, Unbounded, Be Vietnam Pro, Lexend, Manrope, Public Sans, Mali, Patrick Hand.
**No Vietnamese subset:** Instrument Serif, Instrument Sans, Syne, Sora, Gloock, DM Serif Display, DM Mono, Schibsted Grotesk, Bebas Neue, Young Serif, Martian Mono, Caveat.

## 2. Candidate directions
- **D1 Huy Phan Vol.2 adapted ("Halftone grey")**: giant day numeral as the date + small column list; halftone line art as decor. Fonts: Big Shoulders Display + Hanken Grotesk (originals are paid). #EDEDED, ink, orange instead of red. Daily note = huge "05 DEC" + 5-7 sentences; WebGL curled-paper stack needs generated cards. Static halftone in reading mode; vertical cards on phones. Risks: portfolio-shaped, uppercase coloured copy poor for body text, font substitution weakens the match.
- **D2 Press-room ledger (recommended)**: the site is one dated ledger: status bar (HCMC clock, "day N" streak), home = what's-new feed of daily notes, weekly posts, course summaries, links; ⌘K; changelog-style archive. Hanken Grotesk UI, Newsreader 19-20 px reading, JetBrains Mono only for timestamps/numerals. Paper #D6D6D5 / ink #1E1E1E, light/dark/system; orange #FF6A1A the only accent (cloud, links, focus). Daily note = full card per day grouped by week; weekly post links its days; long posts with sticky TOC + progress bar. Effects: theme flip, View Transitions, a shelf of recent notes (WebGL or CSS 3D). Reading mode: shelf → list, instant flip, static status bar. Phone: vertical wheel. Cloud = presence mascot, eyes track pointer on desktop. Risks: Carter's a11y 7.0 (build focus/contrast in from the start); relies on good writing.
- **D3 Cool editorial journal**: type-led; display serif masthead, year-grouped hairline rows; Fraunces (set lighter/larger) + Newsreader or Literata; cool off-white + deep ink blue, orange only on the cloud. One WebGL ink effect on the masthead. Cleanest reading; least immersive.
- **D4 Indexed library**: every note a catalogue entry "No. 0142"; index flips list ↔ carousel; Space Grotesk, Space Mono, Newsreader; black/white + orange. Carousel capped to the last 12; list only on phones and in reading mode. Risk: black/white cliché.

## 3. Ranking
1. D2 Press-room ledger, with D3's reading page (sticky TOC, progress bar, Newsreader 19-20 px).
2. D4 Indexed library.
3. D1 Huy Phan as a skin (grey, numerals, halftone), no red, no portfolio structure.
4. D3 as the article layout inside D2.

Not checked: reduced-motion code on any reference, real phone behaviour, Awwwards score pages for four November SOTDs.
