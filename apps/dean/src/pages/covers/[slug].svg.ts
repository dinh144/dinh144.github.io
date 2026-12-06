import { coverSvg } from '@blog/core/cover';
import { coverPaths } from '@blog/core/routes';
import type { APIContext } from 'astro';

export const getStaticPaths = () => coverPaths();

// Mid-grey lines read on both the paper and the dark background, so one file serves both themes.
export function GET({ params }: APIContext) {
  return new Response(coverSvg(params.slug!, { ink: '#777776', accent: '#d13b19' }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}
