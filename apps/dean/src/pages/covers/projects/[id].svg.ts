import { coverSvg } from '@blog/core/cover';
import { projectCoverPaths } from '@blog/core/routes';
import type { APIContext } from 'astro';

export const getStaticPaths = () => projectCoverPaths();

// Seeded apart from post slugs, so a project never shares a map with a post of the same name.
export function GET({ params }: APIContext) {
  return new Response(coverSvg(`project:${params.id}`, { ink: '#777776', accent: '#d13b19' }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}
