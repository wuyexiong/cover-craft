#!/usr/bin/env node
/**
 * Cover-Craft v2 · Deterministic JSON / CLI -> Multi-Platform HTML Compiler
 *
 * Compiles a declarative cover spec (single combo, variants list, or skeletons x skins matrix)
 * into standalone 4-platform HTML files + a render.mjs-compatible batch.json manifest in <50ms.
 *
 * Usage:
 *   node compile.mjs --spec examples/demo-spec.json --out ./covers
 *   node compile.mjs --skeleton S13 --skin T05,T61 --hook-a "Claude 对决 GPT" --hook-b "实测直接封神！" --logo-a openai --logo-b claude --out ./covers
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_FORMATS, FORMAT_SPECS } from '../engine/formats.mjs';
import { resolveSkeleton, compileCoverHtml } from '../engine/skeletons.mjs';
import { resolveSkin } from '../engine/skins.mjs';

export function printCompileHelp() {
  console.log(`
cover-craft deterministic HTML compiler (16 Skeletons × 67 Skins)

Usage:
  node compile.mjs --spec <spec.json> --out <dir> [options]
  node compile.mjs --skeleton <S01..S16> --skin <T01..T67> --out <dir> [slot flags]

Options:
  --spec <path>         JSON spec file (single combo, variants[], or skeletons[] × skins[])
  --out <dir>           Output directory for compiled HTMLs + batch.json (default: ./covers-build)
  --skeleton <list>     Comma-separated skeleton codes/slugs (e.g. S06 or S06,S13)
  --skin <list>         Comma-separated skin codes/slugs (e.g. T11 or T05,T11,T61)
  --formats <list>      Comma-separated formats: 16x9,4x3,xhs,douyin,wechat (default: 16x9,4x3,xhs,douyin)
  --webfonts            Include Google Fonts <link> in addition to local heavy typography stack
  --badge <text>        Slot: top credibility pill
  --hook-a <text>       Slot: tension / line 1 hook (supports {highlight})
  --hook-b <text>       Slot: twist / payoff hook (supports {highlight})
  --metric <text>       Slot: hero_metric proof number
  --proof <text>        Slot: proof_bar mechanism / bottom anchor
  --brand <text>        Slot: brand / sub_label
  --logo <ref>          Slot: built-in icon slug (e.g. rust, claude, github) or image path
  --logo-a <ref>        Slot: left/rival icon or image path
  --logo-b <ref>        Slot: right/winner icon or image path
  --screenshot <path>   Slot: real UI screenshot file path for S06 / S15
  --portrait <path>     Slot: creator portrait / cutout PNG path for S14
  --video-title <text>  Draft video/post title (enables Title × Cover complementarity audit)
  --angle <key>         Psychological angle tag: loss | magnitude | paradox | authority (or custom label)
  --help                Show this help message
`.trim());
}

export function parseCompileArgs(argv) {
  const opts = {
    spec: null,
    out: './covers-build',
    skeleton: null,
    skin: null,
    formats: null,
    webfonts: false,
    videoTitle: null,
    angle: null,
    cliSlots: {},
    help: false,
  };

  const slotMap = {
    '--badge': 'badge',
    '--hook-a': 'hook_a',
    '--hook-b': 'hook_b',
    '--metric': 'hero_metric',
    '--hero-metric': 'hero_metric',
    '--proof': 'proof_bar',
    '--proof-bar': 'proof_bar',
    '--brand': 'brand',
    '--status': 'status_tag',
    '--footer': 'footer_pill',
    '--logo': 'logo',
    '--icon': 'icon',
    '--logo-a': 'logo_a',
    '--logo-b': 'logo_b',
    '--label-a': 'label_a',
    '--label-b': 'label_b',
    '--stat-a': 'stat_a',
    '--stat-b': 'stat_b',
    '--screenshot': 'screenshot',
    '--portrait': 'portrait',
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--webfonts') opts.webfonts = true;
    else if (a === '--spec' || a === '-s' || a === '--input' || a === '-i') opts.spec = argv[++i];
    else if (a === '--out' || a === '-o') opts.out = argv[++i];
    else if (a === '--skeleton') opts.skeleton = argv[++i];
    else if (a === '--skin') opts.skin = argv[++i];
    else if (a === '--formats' || a === '--format') opts.formats = argv[++i];
    else if (a === '--video-title') opts.videoTitle = argv[++i];
    else if (a === '--angle') opts.angle = argv[++i];
    else if (slotMap[a]) opts.cliSlots[slotMap[a]] = argv[++i];
  }
  return opts;
}

function splitList(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.map(String).map((s) => s.trim()).filter(Boolean);
  return String(val).split(',').map((s) => s.trim()).filter(Boolean);
}

/**
 * Expands a spec object + CLI overrides into normalized compilation variants & tasks.
 */
const ANGLE_LABELS = {
  loss: '⚠️ 损失避坑角',
  fear: '⚠️ 损失避坑角',
  warning: '⚠️ 损失避坑角',
  magnitude: '📉 百倍量级角',
  gain: '📉 百倍量级角',
  '100x': '📉 百倍量级角',
  paradox: '⚡ 反常识悖论角',
  curiosity: '⚡ 反常识悖论角',
  clash: '⚡ 反常识悖论角',
  authority: '🏆 权威封神角',
  tier: '🏆 权威封神角',
};

function formatAngleLabel(rawAngle) {
  if (!rawAngle) return '';
  const key = String(rawAngle).trim().toLowerCase();
  return ANGLE_LABELS[key] || String(rawAngle).trim();
}

export function expandSpec(rawSpec = {}, opts = {}, baseDir = process.cwd()) {
  const baseSlots = {
    ...(rawSpec.slots || {}),
    ...(opts.cliSlots || {}),
  };
  const topVideoTitle = opts.videoTitle || rawSpec.videoTitle || '';
  const topAngle = opts.angle || rawSpec.angle || '';

  const formatList = splitList(opts.formats || rawSpec.formats).length > 0
    ? splitList(opts.formats || rawSpec.formats)
    : DEFAULT_FORMATS;

  for (const f of formatList) {
    if (!FORMAT_SPECS[f]) {
      throw new Error(`Invalid format "${f}". Supported formats: ${Object.keys(FORMAT_SPECS).join(', ')}`);
    }
  }

  const webfonts = Boolean(opts.webfonts || rawSpec.webfonts);
  let variants = [];

  if (Array.isArray(rawSpec.variants) && rawSpec.variants.length > 0 && !opts.skeleton && !opts.skin) {
    variants = rawSpec.variants.map((v) => {
      const sk = resolveSkeleton(v.skeleton || rawSpec.skeleton || 'S06');
      const tn = resolveSkin(v.skin || rawSpec.skin || 'T11');
      const id = v.id || `${sk.code.toLowerCase()}_${tn.code.toLowerCase()}`;
      const angle = formatAngleLabel(v.angle || topAngle);
      const videoTitle = v.videoTitle || topVideoTitle;
      return {
        id,
        label: v.label || `${sk.code} × ${tn.code} (${tn.zh})`,
        angle,
        videoTitle,
        skeleton: sk,
        skin: tn,
        formats: splitList(v.formats).length > 0 ? splitList(v.formats) : formatList,
        slots: { ...baseSlots, ...(v.slots || {}) },
      };
    });
  } else {
    const skList = splitList(opts.skeleton || rawSpec.skeletons || rawSpec.skeleton || 'S06');
    const tnList = splitList(opts.skin || rawSpec.skins || rawSpec.skin || 'T11');
    const angle = formatAngleLabel(topAngle);
    for (const skQ of skList) {
      const sk = resolveSkeleton(skQ);
      for (const tnQ of tnList) {
        const tn = resolveSkin(tnQ);
        variants.push({
          id: `${sk.code.toLowerCase()}_${tn.code.toLowerCase()}`,
          label: `${sk.code} × ${tn.code} (${tn.zh})`,
          angle,
          videoTitle: topVideoTitle,
          skeleton: sk,
          skin: tn,
          formats: formatList,
          slots: baseSlots,
        });
      }
    }
  }

  // Deduplicate variant IDs if same skeleton+skin appears twice with different copy
  const seen = new Map();
  for (const v of variants) {
    const count = (seen.get(v.id) || 0) + 1;
    seen.set(v.id, count);
    if (count > 1) v.id = `${v.id}_v${count}`;
  }

  return { variants, webfonts, baseDir };
}

export function compileToDirectory(rawSpec, opts = {}, baseDir = process.cwd()) {
  const outDir = path.resolve(opts.out || './covers-build');
  const { variants, webfonts } = expandSpec(rawSpec, opts, baseDir);
  const multiVariant = variants.length > 1 || Boolean(rawSpec.forceSubfolders);

  fs.mkdirSync(outDir, { recursive: true });
  const batchItems = [];

  for (const v of variants) {
    const targetDir = multiVariant ? path.join(outDir, v.id) : outDir;
    fs.mkdirSync(targetDir, { recursive: true });

    for (const fmtKey of v.formats) {
      const fmtSpec = FORMAT_SPECS[fmtKey];
      const html = compileCoverHtml({
        skeleton: v.skeleton,
        skin: v.skin,
        format: fmtKey,
        slots: v.slots,
        baseDir,
        webfonts,
        title: `${v.label} · ${fmtSpec.label}`,
        videoTitle: v.videoTitle,
        angle: v.angle,
      });

      const htmlAbs = path.join(targetDir, fmtSpec.filename);
      fs.writeFileSync(htmlAbs, html, 'utf8');

      const relHtml = path.relative(outDir, htmlAbs).split(path.sep).join('/');
      const relPng = relHtml.replace(/\.html$/i, '.png');

      batchItems.push({
        variant: multiVariant ? v.id : undefined,
        label: v.label,
        angle: v.angle || undefined,
        videoTitle: v.videoTitle || undefined,
        skeleton: v.skeleton.code,
        skin: v.skin.code,
        format: fmtKey,
        html: relHtml,
        out: relPng,
      });
    }
  }

  const manifestPath = path.join(outDir, 'batch.json');
  const manifest = {
    name: rawSpec.name || 'cover-craft-compiled-batch',
    videoTitle: opts.videoTitle || rawSpec.videoTitle || undefined,
    generatedAt: new Date().toISOString(),
    variantCount: variants.length,
    coverCount: batchItems.length,
    items: batchItems,
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

  return { outDir, manifestPath, manifest, variants };
}

async function main() {
  const opts = parseCompileArgs(process.argv.slice(2));
  if (opts.help || (!opts.spec && !opts.skeleton && !opts.skin && Object.keys(opts.cliSlots).length === 0)) {
    printCompileHelp();
    process.exit(opts.help ? 0 : 1);
  }

  let rawSpec = {};
  let baseDir = process.cwd();
  if (opts.spec) {
    const specPath = path.resolve(opts.spec);
    if (!fs.existsSync(specPath)) {
      throw new Error(`Spec file not found: ${specPath}`);
    }
    rawSpec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
    baseDir = path.dirname(specPath);
  }

  const res = compileToDirectory(rawSpec, opts, baseDir);
  console.log(
    `cover-craft compile — ${res.variants.length} variant(s), ${res.manifest.coverCount} HTML template(s) -> ${res.outDir}\n` +
    `Manifest: ${res.manifestPath}`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(`\n[cover-craft compile error] ${err.message}`);
    process.exit(1);
  });
}
