#!/usr/bin/env node
/**
 * cover-craft mobile-thumbnail-first comparison wall generator.
 *
 * Scans a directory of rendered covers and generates a standalone interactive HTML board
 * defaulting to Mobile Thumbnail Mode (236px wide) with safe-zone overlays, dark/light feed toggle,
 * format switcher, lightbox zoom, and shortlist picker.
 *
 * Usage:
 *   node build-compare.mjs --dir ./covers --out ./covers_compare.html
 */

import fs from 'node:fs';
import path from 'node:path';

function printHelp() {
  console.log(`
cover-craft interactive mobile compare wall builder

Usage:
  node build-compare.mjs --dir <covers-dir> [--out <compare.html>] [--title <text>]

Options:
  --dir <path>      Directory containing cover PNGs (flat or one subfolder per variant)
  --out <path>      Output HTML file (default: <dir>/covers_compare.html)
  --title <text>    Board title (default: "Cover-Craft · Mobile Feed Compare Wall")
  --help            Show this help message
`.trim());
}

function parseArgs(argv) {
  const opts = { dir: null, out: null, title: 'Cover-Craft · Mobile Feed Compare Wall', help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--dir' || a === '-d') opts.dir = argv[++i];
    else if (a === '--out' || a === '-o') opts.out = argv[++i];
    else if (a === '--title' || a === '-t') opts.title = argv[++i];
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
  if (lower.includes('4x3') || lower.includes('1440x1080')) return '4x3';
  if (lower.includes('16x9') || lower.includes('1920x1080')) return '16x9';
  return '16x9';
}

function scanDirectory(rootDir, outHtmlDir) {
  const variants = [];
  const entries = fs.readdirSync(rootDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));

  // Check for direct PNGs in rootDir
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
    variants.push({ id: path.basename(rootDir), label: path.basename(rootDir), files: rootFiles });
  }

  // Check one-level subdirectories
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
      variants.push({ id: e.name, label: e.name.replace(/[_-]+/g, ' ').toUpperCase(), files });
    }
  }

  return variants;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function buildHtml(title, variants) {
  const payload = JSON.stringify(variants);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
<style>
  :root {
    --bg: #0c0e14; --surface: #151923; --border: #262d3f; --text: #f3f5f8; --muted: #94a3b8;
    --accent: #ffe600; --accent-ink: #0a0c12;
  }
  body.light-feed {
    --bg: #f1f3f6; --surface: #ffffff; --border: #d8dee8; --text: #111318; --muted: #5b6474;
    --accent: #111318; --accent-ink: #ffffff;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Segoe UI", sans-serif;
    padding: 20px 24px 60px; transition: background 0.15s, color 0.15s;
  }
  .toolbar {
    position: sticky; top: 0; z-index: 20; background: var(--bg);
    padding: 12px 0 16px; border-bottom: 1px solid var(--border); margin-bottom: 20px;
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
  }
  .brand { font-size: 18px; font-weight: 900; margin-right: auto; letter-spacing: -0.3px; }
  .brand span { color: #ff5c1a; }
  .btn-group { display: inline-flex; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 3px; gap: 3px; }
  button {
    border: none; background: transparent; color: var(--muted); cursor: pointer;
    font-size: 13px; font-weight: 700; padding: 7px 12px; border-radius: 7px; transition: all 0.12s;
  }
  button:hover { color: var(--text); }
  button.active { background: var(--accent); color: var(--accent-ink); }
  .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(236px, 1fr)); }
  .grid.large-mode { grid-template-columns: repeat(auto-fill, minmax(460px, 1fr)); }
  .grid.matrix-mode { grid-template-columns: 1fr; gap: 22px; }
  .card {
    background: var(--surface); border: 1.5px solid var(--border); border-radius: 12px; overflow: hidden;
    display: flex; flex-direction: column;
  }
  .card.picked { border-color: #10f5a0; box-shadow: 0 0 0 2px rgba(16,245,160,0.35); }
  .card-hdr {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 8px 10px; border-bottom: 1px solid var(--border); font-size: 12px; font-weight: 800;
  }
  .pick-btn { padding: 3px 8px; font-size: 11px; border: 1px solid var(--border); border-radius: 6px; }
  .card.picked .pick-btn { background: #10f5a0; color: #06251c; border-color: #10f5a0; }
  .img-wrap { position: relative; cursor: zoom-in; background: #000; }
  .img-wrap img { display: block; width: 100%; height: auto; }
  .matrix-row { display: grid; grid-template-columns: 1.38fr 1.04fr 0.78fr 0.78fr; gap: 12px; padding: 12px; align-items: end; }
  .matrix-cell-label { font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
  .safe-overlay { display: none; position: absolute; pointer-events: none; border: 2px dashed rgba(255,59,71,0.95); background: rgba(255,59,71,0.22); }
  body.show-safe .safe-overlay { display: block; }
  .safe-16x9 { right: 0; bottom: 0; width: 13.02%; height: 10.18%; }
  .safe-4x3 { right: 0; bottom: 0; width: 18.06%; height: 10.18%; }
  .safe-xhs { inset: 5.06% 6.76%; background: transparent; border-color: rgba(16,245,160,0.95); }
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
<body>
  <div class="toolbar">
    <div class="brand">${escapeHtml(title)} <span id="countBadge"></span></div>
    <div class="btn-group" id="fmtGroup">
      <button data-fmt="16x9" class="active">16:9</button>
      <button data-fmt="4x3">4:3</button>
      <button data-fmt="xhs">小红书 3:4</button>
      <button data-fmt="douyin">抖音 3:4</button>
      <button data-fmt="matrix">4-Platform Matrix</button>
    </div>
    <div class="btn-group">
      <button id="thumbBtn" class="active">Mobile 236px</button>
      <button id="largeBtn">Large View</button>
    </div>
    <div class="btn-group">
      <button id="safeBtn">Safe Zones</button>
      <button id="themeBtn">Light Feed</button>
      <button id="copyPicksBtn">Copy Picks (0)</button>
    </div>
  </div>
  <div id="grid" class="grid"></div>
  <div id="lightbox" class="lightbox">
    <img id="lbImg" src="" alt="" />
    <div class="lb-meta"><span id="lbLabel"></span><span style="color:#94a3b8;font-size:12px;">← / → navigate · ESC close</span></div>
  </div>
<script>
  const VARIANTS = ${payload};
  const FMT_LABELS = { '16x9': '16:9 YouTube/B站', '4x3': '4:3 B站信息流', 'xhs': '小红书 3:4', 'douyin': '抖音 3:4' };
  const STORAGE_KEY = 'cover_craft_picks_v1';
  let currentFmt = '16x9';
  let largeMode = false;
  let picks = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  let lbItems = [];
  let lbIdx = 0;

  function safeHtml(fmt) {
    if (fmt === '16x9') return '<div class="safe-overlay safe-16x9"></div>';
    if (fmt === '4x3') return '<div class="safe-overlay safe-4x3"></div>';
    if (fmt === 'xhs') return '<div class="safe-overlay safe-xhs"></div>';
    if (fmt === 'douyin') return '<div class="safe-overlay safe-dy-t"></div><div class="safe-overlay safe-dy-b"></div>';
    return '';
  }

  function updatePicksBtn() {
    document.getElementById('copyPicksBtn').textContent = 'Copy Picks (' + picks.size + ')';
  }

  function render() {
    const grid = document.getElementById('grid');
    grid.className = 'grid' + (currentFmt === 'matrix' ? ' matrix-mode' : largeMode ? ' large-mode' : '');
    lbItems = [];
    document.getElementById('countBadge').textContent = '(' + VARIANTS.length + ')';

    grid.innerHTML = VARIANTS.map((v) => {
      const picked = picks.has(v.id);
      if (currentFmt === 'matrix') {
        const cells = ['16x9', '4x3', 'xhs', 'douyin'].map((f) => {
          const src = v.files[f];
          if (!src) return '<div><div class="matrix-cell-label">' + FMT_LABELS[f] + '</div><div style="color:#64748b;font-size:12px;padding:12px;">Missing</div></div>';
          const idx = lbItems.push({ src, label: v.label + ' · ' + FMT_LABELS[f] }) - 1;
          return '<div><div class="matrix-cell-label">' + FMT_LABELS[f] + '</div><div class="img-wrap" data-lb="' + idx + '"><img src="' + src + '" loading="lazy"/>' + safeHtml(f) + '</div></div>';
        }).join('');
        return '<div class="card' + (picked ? ' picked' : '') + '"><div class="card-hdr"><span>' + v.label + '</span><button class="pick-btn" data-pick="' + v.id + '">' + (picked ? '★ Picked' : '☆ Pick') + '</button></div><div class="matrix-row">' + cells + '</div></div>';
      }
      const src = v.files[currentFmt] || Object.values(v.files)[0];
      if (!src) return '';
      const idx = lbItems.push({ src, label: v.label + ' · ' + (FMT_LABELS[currentFmt] || currentFmt) }) - 1;
      return '<div class="card' + (picked ? ' picked' : '') + '"><div class="card-hdr"><span>' + v.label + '</span><button class="pick-btn" data-pick="' + v.id + '">' + (picked ? '★ Picked' : '☆ Pick') + '</button></div><div class="img-wrap" data-lb="' + idx + '"><img src="' + src + '" loading="lazy"/>' + safeHtml(currentFmt) + '</div></div>';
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
  document.getElementById('thumbBtn').onclick = () => { largeMode = false; thumbBtn.classList.add('active'); largeBtn.classList.remove('active'); render(); };
  document.getElementById('largeBtn').onclick = () => { largeMode = true; largeBtn.classList.add('active'); thumbBtn.classList.remove('active'); render(); };
  document.getElementById('safeBtn').onclick = (e) => { document.body.classList.toggle('show-safe'); e.target.classList.toggle('active'); };
  document.getElementById('themeBtn').onclick = (e) => { document.body.classList.toggle('light-feed'); e.target.classList.toggle('active'); };
  document.getElementById('copyPicksBtn').onclick = () => {
    const text = [...picks].join(', ');
    if (navigator.clipboard && text) navigator.clipboard.writeText(text);
    alert(text ? 'Copied picks: ' + text : 'No covers picked yet.');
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

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.dir) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }
  const dir = path.resolve(opts.dir);
  if (!fs.existsSync(dir)) {
    throw new Error(`Directory not found: ${dir}`);
  }
  const outPath = opts.out ? path.resolve(opts.out) : path.join(dir, 'covers_compare.html');
  const variants = scanDirectory(dir, path.dirname(outPath));
  if (variants.length === 0) {
    throw new Error(`No cover images found in: ${dir}`);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buildHtml(opts.title, variants), 'utf8');
  console.log(`Generated compare wall (${variants.length} variant(s)) -> ${outPath}`);
}

main();
