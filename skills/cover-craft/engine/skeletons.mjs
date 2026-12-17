/**
 * Cover-Craft v2 · Unified 16-Skeleton Registry & HTML Document Compiler
 */

import { CLASSIC_SKELETONS } from './skeletons-classic.mjs';
import { VISUAL_SKELETONS } from './skeletons-visual.mjs';
import { FORMAT_SPECS, inferFormatKey, wrapCoverDocument } from './formats.mjs';
import { resolveSkin } from './skins.mjs';

export const ALL_SKELETONS = [...CLASSIC_SKELETONS, ...VISUAL_SKELETONS];

export const SKELETON_MAP = new Map();
for (const sk of ALL_SKELETONS) {
  SKELETON_MAP.set(sk.code.toUpperCase(), sk);
  SKELETON_MAP.set(sk.slug.toLowerCase(), sk);
  SKELETON_MAP.set(sk.zh, sk);
}

export function resolveSkeleton(query = 'S06') {
  if (!query) return SKELETON_MAP.get('S06');
  const raw = String(query).trim();
  const codeMatch = raw.match(/\b(S\d{2})\b/i);
  if (codeMatch && SKELETON_MAP.has(codeMatch[1].toUpperCase())) {
    return SKELETON_MAP.get(codeMatch[1].toUpperCase());
  }
  const lower = raw.toLowerCase();
  if (SKELETON_MAP.has(lower)) return SKELETON_MAP.get(lower);
  if (SKELETON_MAP.has(raw)) return SKELETON_MAP.get(raw);
  for (const sk of ALL_SKELETONS) {
    if (lower.includes(sk.slug) || raw.includes(sk.zh)) return sk;
  }
  throw new Error(`Unknown skeleton "${query}". Expected S01–S16 or skeleton slug (e.g., ui-arrow, vs-arena).`);
}

export function compileCoverHtml({
  skeleton: skeletonQuery = 'S06',
  skin: skinQuery = 'T11',
  format = '16x9',
  slots = {},
  baseDir = process.cwd(),
  webfonts = false,
  title = '',
  videoTitle = '',
  angle = '',
} = {}) {
  const skeleton = typeof skeletonQuery === 'object' ? skeletonQuery : resolveSkeleton(skeletonQuery);
  const skin = typeof skinQuery === 'object' ? skinQuery : resolveSkin(skinQuery);
  const formatKey = inferFormatKey(format, format);
  const formatSpec = FORMAT_SPECS[formatKey];
  if (!formatSpec) {
    throw new Error(`Unsupported format "${format}". Expected one of: ${Object.keys(FORMAT_SPECS).join(', ')}`);
  }

  // Allow per-format slot overrides via slots.overrides?.[formatKey]
  const mergedSlots = {
    ...slots,
    ...(slots?.overrides?.[formatKey] || {}),
  };

  const { bodyHtml, extraCss = '' } = skeleton.render({
    slots: mergedSlots,
    skin,
    formatSpec,
    baseDir,
  });

  return wrapCoverDocument({
    skin,
    skeleton,
    formatSpec,
    extraCss,
    bodyHtml,
    webfonts,
    title,
    videoTitle,
    angle,
  });
}
