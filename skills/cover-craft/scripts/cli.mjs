#!/usr/bin/env node
/**
 * Cover-Craft v2 · Unified Open-Source CLI
 *
 * Commands:
 *   cover-craft generate   Compile spec/flags -> render PNGs -> 8-point QA -> build feed compare wall
 *   cover-craft compile    Compile spec/flags -> standalone multi-platform HTMLs + batch.json
 *   cover-craft render     Render HTML / batch.json / spec.json + run 8-point QA
 *   cover-craft compare    Build interactive mobile feed simulator HTML wall
 *   cover-craft catalog    Browse 18 Skeletons, 67 Skins, and 34+ Built-in Vector Icons
 */

import fs from 'node:fs';
import path from 'node:path';
import { ALL_SKELETONS } from '../engine/skeletons.mjs';
import { ALL_SKINS } from '../engine/skins.mjs';
import { ICON_CATALOG } from '../engine/icons.mjs';
import { parseCompileArgs, compileToDirectory, printCompileHelp } from './compile.mjs';
import { parseRenderArgs, runRenderBatch, printRenderHelp } from './render.mjs';
import { parseCompareArgs, generateCompareWall, printCompareHelp } from './build-compare.mjs';

function printMainHelp() {
  console.log(`
Cover-Craft v2.1 · First-Principles High-CTR Multi-Platform Cover Engine
(18 Structural Skeletons × 67 Visual Skins = 1,206 Combinations)

Usage:
  cover-craft generate --spec <spec.json> --out <dir> [--strict] [--compare]
  cover-craft generate --skeleton S13 --skin T05,T61 --hook-a "Claude 对决 GPT" --hook-b "实测直接封神！" --out ./covers
  cover-craft compile  --spec <spec.json> --out <dir>
  cover-craft render   --input <batch.json|file.html> --out <dir> --strict
  cover-craft compare  --dir <covers-dir> [--video-title "<draft title>"]
  cover-craft catalog  [--skeletons | --skins | --icons] [--mood bright|dark|editorial|tactile] [--json]
`.trim());
}

function runCatalog(argv) {
  const showJson = argv.includes('--json');
  const moodIdx = argv.indexOf('--mood');
  const moodFilter = moodIdx >= 0 ? argv[moodIdx + 1]?.toLowerCase() : null;
  const onlySk = argv.includes('--skeletons');
  const onlySkins = argv.includes('--skins');
  const onlyIcons = argv.includes('--icons');
  const showAll = !onlySk && !onlySkins && !onlyIcons;

  const skins = moodFilter ? ALL_SKINS.filter((s) => s.mood === moodFilter) : ALL_SKINS;
  const icons = Object.entries(ICON_CATALOG).map(([slug, meta]) => ({ slug, label: meta.label, color: meta.color }));

  if (showJson) {
    const out = {};
    if (showAll || onlySk) out.skeletons = ALL_SKELETONS.map(({ code, slug, zh, hook }) => ({ code, slug, zh, hook }));
    if (showAll || onlySkins) out.skins = skins.map(({ code, slug, zh, mood }) => ({ code, slug, zh, mood }));
    if (showAll || onlyIcons) out.icons = icons;
    console.log(JSON.stringify(out, null, 2));
    return;
  }

  if (showAll || onlySk) {
    console.log(`\n=== 18 Structural Skeletons (S01–S18) ===`);
    for (const sk of ALL_SKELETONS) {
      console.log(`  ${sk.code}  ${sk.slug.padEnd(20)} ${sk.zh.padEnd(10)} — ${sk.hook}`);
    }
  }
  if (showAll || onlySkins) {
    console.log(`\n=== ${skins.length} Visual Skins ${moodFilter ? `(mood=${moodFilter})` : '(T01–T67)'} ===`);
    for (const s of skins) {
      console.log(`  ${s.code}  ${s.slug.padEnd(26)} [${s.mood.padEnd(9)}]  ${s.zh}`);
    }
  }
  if (showAll || onlyIcons) {
    console.log(`\n=== ${icons.length} Built-in Offline Vector Icons ===`);
    console.log('  ' + icons.map((i) => i.slug).join(', '));
  }
}

async function runGenerate(argv) {
  if (argv.includes('--help') || argv.includes('-h')) {
    printCompileHelp();
    return;
  }
  const cOpts = parseCompileArgs(argv);
  const rOpts = parseRenderArgs(argv);
  const wantCompare = argv.includes('--compare') || !argv.includes('--no-compare');
  const videoTitleIdx = argv.indexOf('--video-title');
  const videoTitle = videoTitleIdx >= 0 ? argv[videoTitleIdx + 1] : undefined;

  if (!cOpts.spec && !cOpts.skeleton && !cOpts.skin && Object.keys(cOpts.cliSlots).length === 0) {
    printMainHelp();
    process.exit(1);
  }

  let rawSpec = {};
  let baseDir = process.cwd();
  if (cOpts.spec) {
    const specPath = path.resolve(cOpts.spec);
    if (!fs.existsSync(specPath)) {
      throw new Error(`Spec file not found: ${specPath}`);
    }
    rawSpec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
    baseDir = path.dirname(specPath);
  }

  const compiled = compileToDirectory(rawSpec, cOpts, baseDir);
  console.log(`Compiled ${compiled.variants.length} variant(s) -> ${compiled.outDir}`);

  const renderRes = await runRenderBatch({
    ...rOpts,
    input: compiled.manifestPath,
    out: compiled.outDir,
  });

  if (wantCompare && (compiled.variants.length >= 1 || argv.includes('--compare'))) {
    generateCompareWall({
      dir: compiled.outDir,
      videoTitle: videoTitle || rawSpec.videoTitle || undefined,
    });
  }

  if (rOpts.strict && renderRes.failedCount > 0) {
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    printMainHelp();
    process.exit(0);
  }

  const sub = args[0];
  const rest = args.slice(1);

  if (sub === 'catalog' || sub === 'list') {
    runCatalog(rest);
  } else if (sub === 'generate' || sub === 'gen') {
    await runGenerate(rest);
  } else if (sub === 'compile') {
    if (rest.includes('--help') || rest.includes('-h')) {
      printCompileHelp();
      return;
    }
    const opts = parseCompileArgs(rest);
    let rawSpec = {};
    let baseDir = process.cwd();
    if (opts.spec) {
      const p = path.resolve(opts.spec);
      rawSpec = JSON.parse(fs.readFileSync(p, 'utf8'));
      baseDir = path.dirname(p);
    }
    const res = compileToDirectory(rawSpec, opts, baseDir);
    console.log(`Compiled ${res.variants.length} variant(s) (${res.manifest.coverCount} HTMLs) -> ${res.outDir}`);
  } else if (sub === 'render') {
    if (rest.includes('--help') || rest.includes('-h') || rest.length === 0) {
      printRenderHelp();
      return;
    }
    const opts = parseRenderArgs(rest);
    const res = await runRenderBatch(opts);
    if (opts.strict && res.failedCount > 0) process.exit(1);
  } else if (sub === 'compare') {
    if (rest.includes('--help') || rest.includes('-h') || rest.length === 0) {
      printCompareHelp();
      return;
    }
    generateCompareWall(parseCompareArgs(rest));
  } else if (sub.startsWith('--')) {
    // Default to `generate` if flags passed directly!
    await runGenerate(args);
  } else {
    throw new Error(`Unknown command "${sub}". Run "cover-craft --help" for usage.`);
  }
}

main().catch((err) => {
  console.error(`\n[cover-craft] ${err.message}`);
  process.exit(1);
});
