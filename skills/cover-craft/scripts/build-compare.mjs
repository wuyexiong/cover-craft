#!/usr/bin/env node
/**
 * Cover-Craft v2.1 · First-Principles Packaging Decision Cockpit & Mobile Feed Simulator
 *
 * Combines:
 * 1. Authentic YouTube, Bilibili, Xiaohongshu, Douyin, and WeChat Channels feed mockups
 * 2. Psychological Angle Tags (Loss/Warning vs 100x Magnitude vs Paradox/Curiosity)
 * 3. Live Real-Time Title × Cover Complementarity (Information-Gap) Meter
 * 4. 140px Extreme Squint-Test Mode + 240px Mobile Feed Mode + 4-Platform Matrix
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function printCompareHelp() {
  console.log(`
cover-craft first-principles packaging cockpit & mobile feed simulator

Usage:
  node build-compare.mjs --dir <covers-dir> [--out <compare.html>] [--title <text>] [--video-title <text>]

Options:
  --dir <path>          Directory containing cover PNGs (flat or one subfolder per variant)
  --out <path>          Output HTML file (default: <dir>/covers_compare.html)
  --title <text>        Board header title (default: "Cover-Craft · Packaging Decision Cockpit")
  --video-title <text>  Draft video/post title shown in feed mockups & live synergy meter
  --help                Show this help message
`.trim());
}

export function parseCompareArgs(argv) {
  const opts = {
    dir: null,
    out: null,
    title: 'Cover-Craft · Packaging Decision Cockpit',
    videoTitle: '',
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--dir' || a === '-d') opts.dir = argv[++i];
    else if (a === '--out' || a === '-o') opts.out = argv[++i];
    else if (a === '--title' || a === '-t') opts.title = argv[++i];
    else if (a === '--video-title') opts.videoTitle = argv[++i];
  }
  return opts;
}

function classifyPng(filename) {
  const lower = filename.toLowerCase();
  if (!lower.endsWith('.png') && !lower.endsWith('.jpg') && !lower.endsWith('.jpeg') && !lower.endsWith('.webp')) {
    return null;
  }
  if (lower.includes('douyin') || lower.includes('_dy')) return 'douyin';
  if (lower.includes('xiaohongshu') || lower.includes('xhs')) return 'xhs';
  if (lower.includes('wechat') || lower.includes('6x7') || lower.includes('1080x1260')) return 'wechat';
  if (lower.includes('4x3') || lower.includes('1440x1080')) return '4x3';
  if (lower.includes('16x9') || lower.includes('1920x1080')) return '16x9';
  return '16x9';
}

function readBatchAndQaMeta(rootDir) {
  const batchPath = path.join(rootDir, 'batch.json');
  const qaPath = path.join(rootDir, '.cover-craft-qa.json');
  const metaMap = new Map();
  let defaultVideoTitle = '';

  if (fs.existsSync(batchPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(batchPath, 'utf8'));
      if (raw.videoTitle) defaultVideoTitle = raw.videoTitle;
      for (const item of raw.items || []) {
        const key = item.variant || path.basename(rootDir);
        const prev = metaMap.get(key) || { qaByFmt: {} };
        metaMap.set(key, {
          ...prev,
          label: item.label || prev.label,
          angle: item.angle || prev.angle || '',
          videoTitle: item.videoTitle || prev.videoTitle || '',
        });
      }
    } catch {}
  }

  if (fs.existsSync(qaPath)) {
    try {
      const rawQa = JSON.parse(fs.readFileSync(qaPath, 'utf8'));
      for (const r of rawQa.results || []) {
        const key = r.variant || path.basename(rootDir);
        const prev = metaMap.get(key) || { qaByFmt: {} };
        prev.qaByFmt[r.format] = {
          copyUnits: r.qa?.copyUnits ?? null,
          minFontPx: r.qa?.minFontPx ?? null,
          minContrast: r.qa?.minContrast ?? null,
          coverText: r.qa?.coverText || '',
          angle: r.qa?.angle || prev.angle || '',
        };
        if (!prev.angle && r.qa?.angle) prev.angle = r.qa.angle;
        metaMap.set(key, prev);
      }
    } catch {}
  }

  return { metaMap, defaultVideoTitle };
}

export function scanCompareDirectory(rootDir, outHtmlDir) {
  const variants = [];
  const { metaMap, defaultVideoTitle } = readBatchAndQaMeta(rootDir);
  const entries = fs.readdirSync(rootDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));

  const rootFiles = {};
  for (const e of entries) {
    if (e.isFile()) {
      const fmt = classifyPng(e.name);
      if (fmt && !rootFiles[fmt]) {
        rootFiles[fmt] = path.relative(outHtmlDir, path.join(rootDir, e.name)).split(path.sep).join('/');
      }
    }
  }
  if (Object.keys(rootFiles).length > 0) {
    const id = path.basename(rootDir);
    const m = metaMap.get(id) || {};
    variants.push({
      id,
      label: m.label || id,
      angle: m.angle || '',
      videoTitle: m.videoTitle || '',
      qaByFmt: m.qaByFmt || {},
      files: rootFiles,
    });
  }

  for (const e of entries) {
    if (!e.isDirectory() || e.name.startsWith('.')) continue;
    const subPath = path.join(rootDir, e.name);
    const files = {};
    for (const f of fs.readdirSync(subPath).sort()) {
      const fmt = classifyPng(f);
      if (fmt && !files[fmt]) {
        files[fmt] = path.relative(outHtmlDir, path.join(subPath, f)).split(path.sep).join('/');
      }
    }
    if (Object.keys(files).length > 0) {
      const m = metaMap.get(e.name) || {};
      variants.push({
        id: e.name,
        label: m.label || e.name.replace(/[_-]+/g, ' ').toUpperCase(),
        angle: m.angle || '',
        videoTitle: m.videoTitle || '',
        qaByFmt: m.qaByFmt || {},
        files,
      });
    }
  }
  return { variants, defaultVideoTitle };
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function buildHtml(title, videoTitle, variants) {
  const payload = JSON.stringify(variants);
  const hasWechat = variants.some((v) => Boolean(v.files.wechat));
  const fallbackTitle = videoTitle || '深度拆解 4 万行源码：为什么关掉 IDE 窗口，后台 41 款 AI 还能继续满载狂跑？';

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
<style>
  :root {
    --bg: #0e1015; --surface: #171a23; --border: #282f42; --text: #f3f5f8; --muted: #94a3b8;
    --accent: #ffe600; --accent-ink: #0a0c12;
  }
  body.light-feed {
    --bg: #f2f4f7; --surface: #ffffff; --border: #dce1ea; --text: #111318; --muted: #5b6474;
    --accent: #111318; --accent-ink: #ffffff;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Segoe UI", sans-serif;
    padding: 18px 24px 64px; transition: background 0.15s, color 0.15s;
  }
  .toolbar {
    position: sticky; top: 0; z-index: 20; background: var(--bg);
    padding: 12px 0 14px; border-bottom: 1px solid var(--border); margin-bottom: 14px;
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
  }
  .brand { font-size: 17px; font-weight: 900; margin-right: auto; letter-spacing: -0.3px; }
  .brand span { color: #ff5c1a; }
  .title-bar {
    display: flex; align-items: center; gap: 10px; margin-bottom: 18px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 9px 14px;
  }
  .title-bar label { font-size: 12px; font-weight: 800; color: #ff8c42; white-space: nowrap; }
  .title-bar input {
    flex: 1; background: transparent; border: none; color: var(--text); font-size: 13px; font-weight: 600; outline: none;
  }
  .title-hint { font-size: 11px; color: var(--muted); white-space: nowrap; }
  .btn-group { display: inline-flex; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 3px; gap: 3px; }
  button {
    border: none; background: transparent; color: var(--muted); cursor: pointer;
    font-size: 12.5px; font-weight: 700; padding: 6px 11px; border-radius: 7px; transition: all 0.12s;
  }
  button:hover { color: var(--text); }
  button.active { background: var(--accent); color: var(--accent-ink); }
  .grid { display: grid; gap: 18px; grid-template-columns: repeat(auto-fill, minmax(244px, 1fr)); }
  .grid.squint-mode { grid-template-columns: repeat(auto-fill, minmax(144px, 162px)); gap: 14px; }
  .grid.large-mode { grid-template-columns: repeat(auto-fill, minmax(460px, 1fr)); }
  .grid.matrix-mode { grid-template-columns: 1fr; gap: 22px; }
  .card {
    background: var(--surface); border: 1.5px solid var(--border); border-radius: 14px; overflow: hidden;
    display: flex; flex-direction: column;
  }
  .card.picked { border-color: #10f5a0; box-shadow: 0 0 0 2px rgba(16,245,160,0.35); }
  .card-hdr {
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    padding: 8px 10px; border-bottom: 1px solid var(--border); font-size: 11.5px; font-weight: 800;
  }
  .telem-row {
    display: flex; flex-wrap: wrap; align-items: center; gap: 5px;
    padding: 6px 10px; border-bottom: 1px solid var(--border); font-size: 10.5px; font-weight: 700;
  }
  .grid.squint-mode .telem-row, .grid.squint-mode .card-hdr { display: none; }
  .pill { padding: 2px 7px; border-radius: 5px; white-space: nowrap; }
  .pill-angle { background: rgba(255,184,0,0.16); color: #ffd24d; border: 1px solid rgba(255,184,0,0.4); }
  .pill-copy { background: rgba(148,163,184,0.14); color: var(--muted); }
  .pill-copy.min-yt { background: rgba(56,189,248,0.16); color: #38bdf8; }
  .pill-syn-good { background: rgba(16,245,160,0.16); color: #10f5a0; }
  .pill-syn-mid { background: rgba(148,163,184,0.18); color: var(--text); }
  .pill-syn-bad { background: rgba(255,46,76,0.2); color: #ff6b7a; border: 1px solid rgba(255,46,76,0.5); }
  .pick-btn { padding: 3px 8px; font-size: 11px; border: 1px solid var(--border); border-radius: 6px; }
  .card.picked .pick-btn { background: #10f5a0; color: #06251c; border-color: #10f5a0; }
  .img-wrap { position: relative; cursor: zoom-in; background: #000; overflow: hidden; }
  .img-wrap img { display: block; width: 100%; height: auto; }

  .feed-ui { display: none; pointer-events: none; }
  body.show-feed .feed-ui { display: block; }
  .yt-dur {
    position: absolute; right: 7px; bottom: 7px; background: rgba(0,0,0,0.84); color: #fff;
    font-size: 11px; font-weight: 700; padding: 2px 5px; border-radius: 4px;
  }
  .bili-bar {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 14px 8px 5px;
    background: linear-gradient(transparent, rgba(0,0,0,0.75)); color: #fff;
    font-size: 10.5px; font-weight: 600; display: none; justify-content: space-between;
  }
  body.show-feed .bili-bar { display: flex; }
  .dy-top {
    position: absolute; left: 8px; top: 8px; background: #fe2c55; color: #fff;
    font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 4px;
  }
  .dy-bot {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 8px 7px;
    background: linear-gradient(transparent, rgba(0,0,0,0.78)); color: #fff; font-size: 11px;
  }
  .dy-title { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; font-weight: 600; margin-bottom: 2px; }
  .feed-meta { padding: 10px 11px 12px; display: none; gap: 9px; align-items: flex-start; }
  body.show-feed .feed-meta { display: flex; }
  .grid.squint-mode .feed-meta { padding: 6px 7px 8px; gap: 6px; }
  .grid.squint-mode .avatar { display: none; }
  .grid.squint-mode .meta-title { font-size: 11px; -webkit-line-clamp: 2; }
  .grid.squint-mode .meta-sub { display: none; }
  .avatar { width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg,#ff5c1a,#7c3aed); flex-shrink: 0; }
  .meta-txt { flex: 1; min-width: 0; }
  .meta-title {
    font-size: 12.5px; font-weight: 700; line-height: 1.36; margin-bottom: 4px;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .meta-sub { font-size: 11px; color: var(--muted); display: flex; justify-content: space-between; }

  .matrix-row { display: grid; grid-template-columns: 1.38fr 1.04fr 0.78fr 0.78fr; gap: 12px; padding: 12px; align-items: end; }
  .matrix-cell-label { font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
  .safe-overlay { display: none; position: absolute; pointer-events: none; border: 2px dashed rgba(255,59,71,0.95); background: rgba(255,59,71,0.22); }
  body.show-safe .safe-overlay { display: block; }
  .safe-16x9 { right: 0; bottom: 0; width: 13.02%; height: 10.18%; }
  .safe-4x3 { right: 0; bottom: 0; width: 18.06%; height: 10.18%; }
  .safe-xhs { inset: 5.06% 6.76%; background: transparent; border-color: rgba(16,245,160,0.95); }
  .safe-wechat { inset: 6.82% 7.22%; background: transparent; border-color: rgba(16,245,160,0.95); }
  .safe-dy-t { left: 0; right: 0; top: 0; height: 9.52%; }
  .safe-dy-b { left: 0; right: 0; bottom: 0; height: 13.13%; }
  .lightbox {
    position: fixed; inset: 0; z-index: 50; background: rgba(6,8,12,0.92);
    display: none; flex-direction: column; align-items: center; justify-content: center; padding: 24px;
  }
  .lightbox.open { display: flex; }
  .lightbox img { max-width: 92vw; max-height: 82vh; border-radius: 10px; box-shadow: 0 24px 80px rgba(0,0,0,0.65); }
  .lb-meta { margin-top: 14px; color: #f8fafc; font-weight: 800; font-size: 15px; display: flex; gap: 16px; align-items: center; }
</style>
</head>
<body class="show-feed">
  <div class="toolbar">
    <div class="brand">${escapeHtml(title)} <span id="countBadge"></span></div>
    <div class="btn-group" id="fmtGroup">
      <button data-fmt="16x9" class="active">16:9 YouTube</button>
      <button data-fmt="4x3">4:3 B站</button>
      <button data-fmt="xhs">小红书 3:4</button>
      <button data-fmt="douyin">抖音 3:4</button>
      ${hasWechat ? '<button data-fmt="wechat">视频号 6:7</button>' : ''}
      <button data-fmt="matrix">4端矩阵</button>
    </div>
    <div class="btn-group" id="sizeGroup">
      <button data-size="squint">140px 眯眼测</button>
      <button data-size="thumb" class="active">手机 240px</button>
      <button data-size="large">大图</button>
    </div>
    <div class="btn-group">
      <button id="feedBtn" class="active">信息流模拟</button>
      <button id="safeBtn">安全区红线</button>
      <button id="themeBtn">浅色背景</button>
      <button id="copyPicksBtn">复制选中 (0)</button>
    </div>
  </div>
  <div class="title-bar">
    <label>标题 × 封面悬念方程：</label>
    <input id="videoTitleInput" type="text" value="${escapeHtml(fallbackTitle)}" placeholder="输入拟定视频标题，实时检测每张封面的信息互补度（避免封面复读标题）..." />
    <span class="title-hint">互补 ≥65% 最佳（封面抛视觉反差 + 标题补语境）</span>
  </div>
  <div id="grid" class="grid"></div>
  <div id="lightbox" class="lightbox">
    <img id="lbImg" src="" alt="" />
    <div class="lb-meta"><span id="lbLabel"></span><span style="color:#94a3b8;font-size:12px;">← / → 切换 · ESC 关闭</span></div>
  </div>
<script>
  const VARIANTS = ${payload};
  const FMT_LABELS = { '16x9': '16:9 YouTube/B站', '4x3': '4:3 B站信息流', 'xhs': '小红书 3:4', 'douyin': '抖音 3:4', 'wechat': '视频号 6:7' };
  const STORAGE_KEY = 'cover_craft_picks_v2';
  let currentFmt = '16x9';
  let sizeMode = 'thumb'; // 'squint' | 'thumb' | 'large'
  let picks = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  let lbItems = [];
  let lbIdx = 0;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }

  function extractGrams(str) {
    const lower = String(str || '').toLowerCase();
    const grams = new Set();
    const cjkRuns = lower.match(/[\\u4e00-\\u9fff]{2,}/g) || [];
    for (const run of cjkRuns) {
      for (let i = 0; i < run.length - 1; i++) grams.add(run.slice(i, i + 2));
    }
    const words = lower.match(/[a-z0-9%★+]{2,}/g) || [];
    for (const w of words) grams.add(w);
    return grams;
  }

  function computeSynergy(coverText, vTitle) {
    if (!coverText || !vTitle) return null;
    const cg = extractGrams(coverText);
    const tg = extractGrams(vTitle);
    if (cg.size === 0 || tg.size === 0) return null;
    let hit = 0;
    for (const g of cg) if (tg.has(g)) hit++;
    const overlap = Math.round((hit / cg.size) * 100);
    return { overlap, synergy: Math.max(0, 100 - overlap) };
  }

  function telemetryRowHtml(v, fmt, vTitle) {
    const pills = [];
    if (v.angle) pills.push('<span class="pill pill-angle">' + esc(v.angle) + '</span>');
    const q = (v.qaByFmt && (v.qaByFmt[fmt] || v.qaByFmt['16x9'])) || null;
    if (q && q.copyUnits !== null) {
      const isMin = q.copyUnits <= 11.5;
      pills.push('<span class="pill pill-copy' + (isMin ? ' min-yt' : '') + '">' + (isMin ? '极简 ' : '') + q.copyUnits + 'u</span>');
    }
    if (q && q.coverText && vTitle) {
      const syn = computeSynergy(q.coverText, vTitle);
      if (syn) {
        if (syn.synergy >= 65) pills.push('<span class="pill pill-syn-good">✓ 标题互补 ' + syn.synergy + '%</span>');
        else if (syn.synergy >= 48) pills.push('<span class="pill pill-syn-mid">互补 ' + syn.synergy + '%</span>');
        else pills.push('<span class="pill pill-syn-bad">⚠️ 复读标题 (' + syn.overlap + '%重合)</span>');
      }
    }
    return pills.length > 0 ? '<div class="telem-row">' + pills.join('') + '</div>' : '';
  }

  function safeHtml(fmt) {
    if (fmt === '16x9') return '<div class="safe-overlay safe-16x9"></div>';
    if (fmt === '4x3') return '<div class="safe-overlay safe-4x3"></div>';
    if (fmt === 'xhs') return '<div class="safe-overlay safe-xhs"></div>';
    if (fmt === 'wechat') return '<div class="safe-overlay safe-wechat"></div>';
    if (fmt === 'douyin') return '<div class="safe-overlay safe-dy-t"></div><div class="safe-overlay safe-dy-b"></div>';
    return '';
  }

  function feedOverlayHtml(fmt, vTitle) {
    if (fmt === '16x9') return '<div class="feed-ui yt-dur">14:28</div>';
    if (fmt === '4x3') return '<div class="feed-ui bili-bar"><span>▶ 28.4万 · 1,420</span><span>14:28</span></div>';
    if (fmt === 'douyin') return '<div class="feed-ui dy-top">置顶</div><div class="feed-ui dy-bot"><div class="dy-title">' + esc(vTitle) + '</div><div>▷ 56.2万</div></div>';
    return '';
  }

  function feedFooterHtml(fmt, vTitle) {
    if (fmt === 'douyin') return '';
    if (fmt === 'xhs') {
      return '<div class="feed-meta"><div class="meta-txt"><div class="meta-title">' + esc(vTitle) + '</div><div class="meta-sub"><span>硬核拆解局</span><span>♡ 3,842</span></div></div></div>';
    }
    if (fmt === '4x3') {
      return '<div class="feed-meta"><div class="meta-txt"><div class="meta-title">' + esc(vTitle) + '</div><div class="meta-sub"><span>[UP] 硬核拆解局</span><span>⋮</span></div></div></div>';
    }
    return '<div class="feed-meta"><div class="avatar"></div><div class="meta-txt"><div class="meta-title">' + esc(vTitle) + '</div><div class="meta-sub"><span>硬核拆解局 · 12.8万次观看 · 3小时前</span></div></div></div>';
  }

  function updatePicksBtn() {
    document.getElementById('copyPicksBtn').textContent = '复制选中 (' + picks.size + ')';
  }

  function render() {
    const grid = document.getElementById('grid');
    const globalTitle = document.getElementById('videoTitleInput').value;
    grid.className = 'grid' + (currentFmt === 'matrix' ? ' matrix-mode' : sizeMode === 'large' ? ' large-mode' : sizeMode === 'squint' ? ' squint-mode' : '');
    lbItems = [];
    document.getElementById('countBadge').textContent = '(' + VARIANTS.length + ')';

    grid.innerHTML = VARIANTS.map((v) => {
      const picked = picks.has(v.id);
      const effTitle = globalTitle || v.videoTitle || '';
      if (currentFmt === 'matrix') {
        const cells = ['16x9', '4x3', 'xhs', 'douyin'].map((f) => {
          const src = v.files[f];
          if (!src) return '<div><div class="matrix-cell-label">' + FMT_LABELS[f] + '</div><div style="color:#64748b;font-size:12px;padding:12px;">Missing</div></div>';
          const idx = lbItems.push({ src, label: v.label + ' · ' + FMT_LABELS[f] }) - 1;
          return '<div><div class="matrix-cell-label">' + FMT_LABELS[f] + '</div><div class="img-wrap" data-lb="' + idx + '"><img src="' + src + '" loading="lazy"/>' + safeHtml(f) + '</div></div>';
        }).join('');
        return '<div class="card' + (picked ? ' picked' : '') + '"><div class="card-hdr"><span>' + esc(v.label) + '</span><button class="pick-btn" data-pick="' + esc(v.id) + '">' + (picked ? '★ 已选' : '☆ 选用') + '</button></div>' + telemetryRowHtml(v, '16x9', effTitle) + '<div class="matrix-row">' + cells + '</div></div>';
      }
      const src = v.files[currentFmt] || Object.values(v.files)[0];
      if (!src) return '';
      const idx = lbItems.push({ src, label: v.label + ' · ' + (FMT_LABELS[currentFmt] || currentFmt) }) - 1;
      return '<div class="card' + (picked ? ' picked' : '') + '"><div class="card-hdr"><span>' + esc(v.label) + '</span><button class="pick-btn" data-pick="' + esc(v.id) + '">' + (picked ? '★ 已选' : '☆ 选用') + '</button></div>' + telemetryRowHtml(v, currentFmt, effTitle) + '<div class="img-wrap" data-lb="' + idx + '"><img src="' + src + '" loading="lazy"/>' + feedOverlayHtml(currentFmt, effTitle) + safeHtml(currentFmt) + '</div>' + feedFooterHtml(currentFmt, effTitle) + '</div>';
    }).join('');
    updatePicksBtn();
  }

  document.getElementById('fmtGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-fmt]');
    if (!btn) return;
    currentFmt = btn.dataset.fmt;
    document.querySelectorAll('#fmtGroup button').forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
  document.getElementById('sizeGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-size]');
    if (!btn) return;
    sizeMode = btn.dataset.size;
    document.querySelectorAll('#sizeGroup button').forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
  document.getElementById('videoTitleInput').addEventListener('input', render);
  document.getElementById('feedBtn').onclick = (e) => { document.body.classList.toggle('show-feed'); e.target.classList.toggle('active'); };
  document.getElementById('safeBtn').onclick = (e) => { document.body.classList.toggle('show-safe'); e.target.classList.toggle('active'); };
  document.getElementById('themeBtn').onclick = (e) => { document.body.classList.toggle('light-feed'); e.target.classList.toggle('active'); };
  document.getElementById('copyPicksBtn').onclick = () => {
    const list = [...picks];
    if (list.length === 0) { alert('请先点击卡片右上角「☆ 选用」挑中方案'); return; }
    const text = list.length === 1
      ? 'cp ' + list[0] + '/cover_*.png ./covers/'
      : list.join(', ');
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    alert('已复制到剪贴板：\\n' + text);
  };

  document.getElementById('grid').addEventListener('click', (e) => {
    const pickBtn = e.target.closest('button[data-pick]');
    if (pickBtn) {
      const id = pickBtn.dataset.pick;
      if (picks.has(id)) picks.delete(id); else picks.add(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...picks]));
      render();
      return;
    }
    const wrap = e.target.closest('[data-lb]');
    if (wrap) openLightbox(Number(wrap.dataset.lb));
  });

  function openLightbox(idx) {
    lbIdx = (idx + lbItems.length) % lbItems.length;
    document.getElementById('lbImg').src = lbItems[lbIdx].src;
    document.getElementById('lbLabel').textContent = lbItems[lbIdx].label;
    document.getElementById('lightbox').classList.add('open');
  }
  document.getElementById('lightbox').onclick = (e) => { if (e.target.id === 'lightbox') e.target.classList.remove('open'); };
  window.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
    if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
  });

  render();
</script>
</body>
</html>`;
}

export function generateCompareWall(opts) {
  const dir = path.resolve(opts.dir);
  if (!fs.existsSync(dir)) {
    throw new Error(`Directory not found: ${dir}`);
  }
  const outPath = opts.out ? path.resolve(opts.out) : path.join(dir, 'covers_compare.html');
  const { variants, defaultVideoTitle } = scanCompareDirectory(dir, path.dirname(outPath));
  if (variants.length === 0) {
    throw new Error(`No cover images found in: ${dir}`);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    buildHtml(
      opts.title || 'Cover-Craft · Packaging Decision Cockpit',
      opts.videoTitle || defaultVideoTitle || '',
      variants
    ),
    'utf8'
  );
  console.log(`Generated packaging decision cockpit (${variants.length} variant(s)) -> ${outPath}`);
  return { outPath, variants };
}

function main() {
  const opts = parseCompareArgs(process.argv.slice(2));
  if (opts.help || !opts.dir) {
    printCompareHelp();
    process.exit(opts.help ? 0 : 1);
  }
  generateCompareWall(opts);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
