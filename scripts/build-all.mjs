#!/usr/bin/env node
// Build the site (apps/dean) and assemble ./dist for GitHub Pages.
// Media under public/media is a symlink to content/media, so the copy dereferences links.
import { spawnSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const result = spawnSync('pnpm', ['--filter', 'dean', 'build'], { cwd: root, stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status ?? 1);

const out = join(root, 'dist');
rmSync(out, { recursive: true, force: true });
cpSync(join(root, 'apps', 'dean', 'dist'), out, { recursive: true, dereference: true });
writeFileSync(join(out, '.nojekyll'), '');
console.log('\n✔ assembled dist/ from apps/dean');
