import { unified } from '@astrojs/markdown-remark';
import rehypeCallouts from 'rehype-callouts';
import rehypeImageCaption from 'rehype-image-caption';
import rehypeKatex from 'rehype-katex';
import remarkLinkCard from 'remark-link-card-plus';
import remarkMath from 'remark-math';
import { rehypeCalloutsI18n } from './rehype-callouts-i18n';
import { rehypeFootnotesI18n } from './rehype-footnotes-i18n';
import { rehypeLinkCardThumbs } from './rehype-link-card-thumbs';

/**
 * Shared Markdown pipeline for every theme (Astro 7: plugins go through the `unified` processor,
 * since Sätteri is the default). KaTeX for math, link cards, callouts, image captions, dual-theme Shiki for code:
 * `defaultColor: false` emits --shiki-light / --shiki-dark CSS variables on every token,
 * so each theme decides how code looks in light and dark mode.
 */
export const markdown = {
  processor: unified({
    remarkPlugins: [
      remarkMath,
      // a bare URL on its own line becomes a card; images and favicons are cached under public/
      [remarkLinkCard, { cache: true, shortenUrl: true, thumbnailPosition: 'right', ignoreExtensions: ['.mp4', '.pdf'] }],
    ],
    rehypePlugins: [
      rehypeKatex,
      rehypeFootnotesI18n,
      // GitHub alerts and Obsidian callouts (titles, `-`/`+` folds) from notes published with Enveloppe
      [rehypeCallouts, { theme: 'obsidian' }],
      rehypeCalloutsI18n,
      // an *italic* line right under an image becomes its caption
      [rehypeImageCaption, { wrapImagesWithoutCaptions: false }],
      rehypeLinkCardThumbs,
    ],
  }),
  shikiConfig: {
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false as const,
    wrap: false,
  },
};

/** Vite settings every theme needs: keep the native resvg binding (OG images) out of the bundle. */
export const vite = {
  ssr: { external: ['@resvg/resvg-js'] },
  optimizeDeps: { exclude: ['@resvg/resvg-js'] },
};
