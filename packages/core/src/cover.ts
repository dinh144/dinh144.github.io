/**
 * Generated post covers: topographic contour lines seeded by the post slug, one vermilion summit ring and dot.
 * The same art serves the cover band, list thumbnails (`#thumb`: a crop around the summit) and the OG image.
 * 1200x630, transparent background; strokes keep their width at any display size.
 */
import { contours } from 'd3-contour';
import { createNoise2D } from 'simplex-noise';

export const COVER_W = 1200;
export const COVER_H = 630;
const CELL = 20; // grid step in px: 30 px looked angular
const LEVELS = 14;
const PAD = 2; // extra cells past each edge, so contour rings close outside the picture

/** Deterministic PRNG (mulberry32) from a string, so each slug always gets the same map. */
function rng(seed: string): () => number {
  let a = 0;
  for (const ch of seed) a = (Math.imul(a ^ ch.charCodeAt(0), 2654435761) + 1) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A closed ring of grid points as a smooth path (Catmull-Rom turned into cubic Béziers). */
function ring(points: number[][]): string {
  const p = points.slice(0, -1).map(([x, y]) => [(x - PAD) * CELL, (y - PAD) * CELL]);
  const n = p.length;
  if (n < 6) return ''; // drop specks: they read as stray dashes
  const r = (v: number) => Math.round(v);
  let d = `M${r(p[0][0])} ${r(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    d += `C${r(p1[0] + (p2[0] - p0[0]) / 6)} ${r(p1[1] + (p2[1] - p0[1]) / 6)} ${r(p2[0] - (p3[0] - p1[0]) / 6)} ${r(p2[1] - (p3[1] - p1[1]) / 6)} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d + 'Z';
}

export function coverSvg(seed: string, colors: { ink: string; accent: string }): string {
  const random = rng(seed);
  const noise = createNoise2D(random);
  const cols = COVER_W / CELL + 1 + 2 * PAD,
    rows = COVER_H / CELL + 1 + 2 * PAD;
  // two octaves, stretched a little sideways so the hills read as a landscape band
  const ox = random() * 100,
    oy = random() * 100;
  const values: number[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = i / cols + ox,
        y = j / rows + oy;
      values.push(noise(x * 2.2, y * 1.6) + 0.35 * noise(x * 5, y * 4));
    }
  const min = Math.min(...values),
    max = Math.max(...values);
  const thresholds = Array.from({ length: LEVELS }, (_, k) => min + ((k + 1) * (max - min)) / (LEVELS + 1));
  const maps = contours().size([cols, rows]).thresholds(thresholds)(values);
  const lines = maps
    .slice(0, -1)
    .map((m) => m.coordinates.flatMap((poly) => poly.map(ring)).join(''))
    .filter(Boolean);
  // the highest level is the summit: drawn in vermilion with a dot at the peak
  const top = maps.at(-1)!.coordinates.flatMap((poly) => poly.map(ring)).join('');
  const peak = values.indexOf(max);
  const px = ((peak % cols) - PAD) * CELL,
    py = (Math.floor(peak / cols) - PAD) * CELL;
  const tw = 480,
    th = 252;
  const tx = Math.min(Math.max(px - tw / 2, 0), COVER_W - tw),
    ty = Math.min(Math.max(py - th / 2, 0), COVER_H - th);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COVER_W} ${COVER_H}" preserveAspectRatio="xMidYMid slice">` +
    `<view id="thumb" viewBox="${tx} ${ty} ${tw} ${th}"/>` +
    `<g fill="none" stroke-linejoin="round"><path d="${lines.join('')}" stroke="${colors.ink}" stroke-width="1.2" opacity="0.55" vector-effect="non-scaling-stroke"/>` +
    `<path d="${top}" stroke="${colors.accent}" stroke-width="2.4" vector-effect="non-scaling-stroke"/></g>` +
    `<circle cx="${px}" cy="${py}" r="9" fill="${colors.accent}"/></svg>`
  );
}
