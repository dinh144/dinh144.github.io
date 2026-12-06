import { deanStill } from '@blog/core/brand/logo';
import { coverSvg } from '@blog/core/cover';
import { t, type Locale } from '@blog/core/i18n';
import { renderOg } from '@blog/core/og';
import type { Post } from '@blog/core/posts';
import { ogPaths } from '@blog/core/routes';
import { SITE } from '@blog/core/site';
import type { APIContext } from 'astro';

export const getStaticPaths = () => ogPaths();

// Each theme passes its own palette here so share images match the theme.
const COLORS = { bg: '#d6d6d5', ink: '#1e1e1e', muted: '#4f4f4e', accent: '#a52c0f' };

export async function GET(context: APIContext) {
  const { locale, post } = context.props as { locale: Locale; post: Post };
  const png = await renderOg({
    title: post.data.title,
    kicker: t(locale, `type.${post.data.type}`),
    site: `${SITE.origin.replace('https://', '')}`,
    colors: COLORS,
    // the post's contour map, all grey and light so the title stays readable on top (red summits crossed titles)
    art: coverSvg(post.slug, { ink: '#a9a9a8', accent: '#b5b5b4' }),
    logo: deanStill('idle', 64),
  });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
