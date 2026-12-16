#!/usr/bin/env node
// Copies the website frame geometry from the Brand Center feed (brand.fynygryfgroup.com/brands.json,
// `frames`, built from brand-center src/data/frames.ts) into lib/frame.ts, so every www site uses the
// one frame. The frame is always the frame; only the brand slots change per company or product.
//   npm run frame:sync    rewrite lib/frame.ts from the feed
//   npm run frame:check   exit 1 if lib/frame.ts differs from the feed
// BRANDFEEDURL overrides the feed (a URL or a local brands.json path).
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const VARIANT = 'standard';
const FEED = process.env.BRANDFEEDURL || 'https://brand.fynygryfgroup.com/brands.json';
const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'lib', 'frame.ts');

async function feed() {
  if (!/^https?:\/\//.test(FEED)) return JSON.parse(await readFile(FEED, 'utf8'));
  const res = await fetch(FEED, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`brand feed answered HTTP ${res.status}`);
  return res.json();
}

const num = (g, k) => {
  if (!Number.isInteger(g?.[k]) || g[k] <= 0) throw new Error(`brand feed frames.${VARIANT}.${k} is missing`);
  return g[k];
};

function frameFor(f) {
  const g = f?.frames?.[VARIANT];
  const hairline = f?.frames?.hairline;
  if (typeof hairline !== 'string' || !/^rgba?\([\d.,\s]+\)$/.test(hairline)) throw new Error('brand feed frames.hairline is missing');
  const v = {
    top: num(g, 'top'),
    bottom: num(g, 'bottom'),
    bottomMobile: num(g, 'bottomMobile'),
    ...(VARIANT === 'lowerMenu' && { brandBar: num(g, 'lowerMenu'), brandBarMobile: num(g, 'lowerMenuMobile') }),
    left: num(g, 'rail'),
    right: num(g, 'rail'),
    subBar: num(g, 'subBar'),
    railSlots: num(g, 'railSlots'),
    desktopMin: num(g, 'desktopMin'),
  };
  const notes = {
    bottomMobile: 'Bottom bar collapses below the desktop breakpoint.',
    brandBar: 'Lower menu (product family) bar directly above the bottom bar.',
    subBar: 'Navigation bar under the top bar.',
    railSlots: 'Rail buttons are identical on both sides: seven slots of equal height.',
    desktopMin: 'Desktop breakpoint at which the left/right rails appear.',
  };
  const lines = Object.entries(v).map(([k, n]) => `${notes[k] ? `  /** ${notes[k]} */\n` : ''}  ${k}: ${n},`);
  return { v, hairline, text: `// Website frame geometry (px), copied from the Brand Center feed (frames.${VARIANT}) by
// scripts/sync-frame.mjs. Do not edit by hand: change brand-center src/data/frames.ts,
// publish the feed, then run npm run frame:sync.
export const FRAME = {
${lines.join('\n')}
} as const

/** 1px white hairline at 15% opacity — frames every chrome edge. */
export const HAIRLINE = '${hairline}'
` };
}

function current(src) {
  const body = src.match(/export const FRAME = \{([\s\S]*?)\}\s*as const/)?.[1] ?? '';
  const v = Object.fromEntries([...body.matchAll(/^\s*(\w+):\s*(\d+),/gm)].map((m) => [m[1], Number(m[2])]));
  return { v, hairline: src.match(/export const HAIRLINE = '([^']*)'/)?.[1] ?? null };
}

const want = frameFor(await feed());
if (process.argv.includes('--check')) {
  const have = current(await readFile(file, 'utf8'));
  const drift = Object.keys({ ...want.v, ...have.v }).filter((k) => want.v[k] !== have.v[k]).map((k) => `${k}: site ${have.v[k] ?? '-'}, Brand Center ${want.v[k] ?? '-'}`);
  if (have.hairline !== want.hairline) drift.push(`hairline: site ${have.hairline}, Brand Center ${want.hairline}`);
  if (drift.length) { console.error(`lib/frame.ts differs from the Brand Center frame (${VARIANT}):\n  ${drift.join('\n  ')}\nRun npm run frame:sync.`); process.exit(1); }
  console.log(`lib/frame.ts matches the Brand Center frame (${VARIANT}).`);
} else {
  await writeFile(file, want.text);
  console.log(`lib/frame.ts <- Brand Center frame (${VARIANT})`);
}
