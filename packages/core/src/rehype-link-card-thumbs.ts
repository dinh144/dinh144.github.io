/**
 * temporary: remark-link-card-plus caches the linked page's full-size OG image (often 700 KB+), and no plugin
 * resizes it. This shrinks each cached thumbnail to a 480 px WebP next to the original and points the card at it.
 * The cards arrive as raw HTML nodes, so the src is rewritten in the HTML string.
 * Delete when remark-link-card-plus (or another card plugin) can resize; listed in ~/Projects/referee/gaps.md.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

type Node = { type: string; value?: string; children?: Node[] };

const THUMB = /<img src="(\/remark-link-card-plus\/[^"]+)" class="remark-link-card-plus__image" alt="">/g;

function collect(node: Node, out: Node[]) {
  if (node.type === 'raw' && node.value?.includes('remark-link-card-plus__image')) out.push(node);
  node.children?.forEach((c) => collect(c, out));
}

/** Path of the 480 px WebP for a cached thumbnail, made on first use; null if the image cannot be read. */
async function small(src: string): Promise<string | null> {
  const out = src.replace(/\.[^./]+$/, '') + '.480.webp';
  const dest = join(process.cwd(), 'public', out);
  try {
    if (!existsSync(dest))
      await sharp(join(process.cwd(), 'public', src))
        .resize({ width: 480, withoutEnlargement: true })
        .webp({ quality: 72 })
        .toFile(dest);
    return out;
  } catch {
    return null; // keep the original (e.g. a format sharp rejects)
  }
}

export function rehypeLinkCardThumbs() {
  return async (tree: Node) => {
    const nodes: Node[] = [];
    collect(tree, nodes);
    for (const node of nodes) {
      let html = node.value ?? '';
      for (const [tag, src] of [...html.matchAll(THUMB)]) {
        const s = await small(src);
        if (s)
          html = html.replace(
            tag,
            `<img src="${s}" class="remark-link-card-plus__image" alt="" width="480" loading="lazy" decoding="async">`,
          );
      }
      node.value = html;
    }
  };
}
