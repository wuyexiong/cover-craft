/**
 * Cover-Craft v2 · Offline-Resilient Typography, Optical CJK Balancing & Runtime Auto-Fit
 *
 * Solves 3 core cover production failures:
 * 1. Google Fonts network timeouts / thin PingFang SC fallback -> Instant local font stack + optical 900-weight stroke synthesis
 * 2. Awkward CJK line wraps & orphan characters on 3:4 portrait -> Visual-unit balanced phrase splitter + {highlight} inline DSL
 * 3. Overflowing text or rotated card corners leaking into safe zones -> Pre-screenshot synchronous DOM auto-fit & safe-box clamp
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (m) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]
  ));
}

export function stripMarkup(str) {
  return String(str ?? '')
    .replace(/\{([^{}]+)\}/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s*\|\s*/g, ' ')
    .trim();
}

/**
 * Computes optical width in CJK-character equivalents (1 CJK char = 1.0 unit).
 */
export function measureVisualUnits(raw) {
  const plain = stripMarkup(raw);
  let total = 0;
  for (const ch of plain) {
    const code = ch.codePointAt(0);
    if (ch === ' ' || ch === '\t') total += 0.32;
    else if ('·•-–—/|:.,!?\'"()[]'.includes(ch)) total += 0.36;
    else if ('？！，。、：；「」【】（）《》'.includes(ch)) total += 0.78;
    else if ('★☆⚡✕×✓✔▶●◆▲'.includes(ch)) total += 0.88;
    else if (code >= 0x30 && code <= 0x39) total += 0.62; // 0-9
    else if (code >= 0x41 && code <= 0x5a) total += 0.68; // A-Z
    else if (code >= 0x61 && code <= 0x7a) total += 0.56; // a-z
    else if (code > 0x2e80) total += 1.0; // CJK & full-width
    else total += 0.62;
  }
  return Math.round(total * 100) / 100;
}

function isCjk(ch) {
  if (!ch) return false;
  const c = ch.codePointAt(0);
  return (c >= 0x4e00 && c <= 0x9fff) || (c >= 0x3400 && c <= 0x4dbf);
}

function isTrailingPunct(ch) {
  return '？！!?.，,。：:；;%％★☆）)】」』'.includes(ch);
}

/**
 * Splits a headline into at most 2 visually balanced lines without breaking {highlight} groups
 * or leaving 1-char CJK orphans / lonely punctuation on the second line.
 */
export function smartBreakLines(raw, maxUnitsPerLine = 6.5) {
  const input = String(raw ?? '').trim();
  if (!input) return [];

  // Respect explicit line breaks (\n or |)
  if (input.includes('\n') || input.includes(' | ')) {
    return input
      .split(/\n|\s\|\s/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  const totalUnits = measureVisualUnits(input);
  if (totalUnits <= maxUnitsPerLine) return [input];

  // Build candidate split positions outside {...} braces
  const chars = [...input];
  let depth = 0;
  const candidates = [];

  for (let i = 1; i < chars.length - 1; i++) {
    const ch = chars[i - 1];
    const next = chars[i];
    if (ch === '{') depth++;
    if (ch === '}') depth = Math.max(0, depth - 1);
    if (depth > 0) continue;
    if (next === '}') continue;
    if (isTrailingPunct(next)) continue;

    const leftRaw = chars.slice(0, i).join('').trim();
    const rightRaw = chars.slice(i).join('').trim();
    const leftPlain = stripMarkup(leftRaw);
    const rightPlain = stripMarkup(rightRaw);

    // Avoid 1-char orphan lines
    if ([...leftPlain].length < 2 || [...rightPlain].length < 2) continue;

    const leftU = measureVisualUnits(leftRaw);
    const rightU = measureVisualUnits(rightRaw);
    const balancePenalty = Math.abs(leftU - rightU);
    const overflowPenalty =
      (leftU > maxUnitsPerLine ? (leftU - maxUnitsPerLine) * 2.4 : 0) +
      (rightU > maxUnitsPerLine ? (rightU - maxUnitsPerLine) * 2.4 : 0);

    // Natural boundary bonuses
    let bonus = 0;
    if (ch === ' ' || next === ' ') bonus += 1.4;
    if ('·/—-：:'.includes(ch) || '·/—-'.includes(next)) bonus += 1.5;
    if (ch === '}' || next === '{') bonus += 0.9;
    // Boundary between ASCII/number token (e.g. "41款AI" or "IDE") and CJK
    if (!isCjk(ch) && ch !== '{' && isCjk(next)) bonus += 0.65;
    if (isCjk(ch) && !isCjk(next) && next !== '}') bonus += 0.45;
    // Avoid breaking inside an English word or number
    if (/[A-Za-z0-9.]/.test(ch) && /[A-Za-z0-9.%★+]/.test(next)) bonus -= 4.0;

    const score = -(balancePenalty + overflowPenalty) + bonus;
    candidates.push({ i, leftRaw, rightRaw, score });
  }

  if (candidates.length === 0) return [input];
  candidates.sort((a, b) => b.score - a.score);
  const best = candidates[0];
  return [
    best.leftRaw.replace(/[·\s]+$/, ''),
    best.rightRaw.replace(/^[·\s]+/, ''),
  ];
}

/**
 * Formats rich text slots:
 * - {text} or **text** -> <span class="cc-hl">text</span>
 * - Trailing full-width ？/！ -> <span class="cc-qmark">！</span> optical trim
 */
export function formatRichText(raw, opts = {}) {
  const {
    highlightClass = 'cc-hl',
    trimEndPunct = true,
    maxUnitsPerLine = 0,
  } = opts;

  const lines = maxUnitsPerLine > 0 ? smartBreakLines(raw, maxUnitsPerLine) : String(raw ?? '').split('\n');

  const formatLine = (line) => {
    // Tokenize {highlight} and **highlight**
    const parts = [];
    const regex = /\{([^{}]+)\}|\*\*([^*]+)\*\*/g;
    let lastIdx = 0;
    let match;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIdx) {
        parts.push({ hl: false, text: line.slice(lastIdx, match.index) });
      }
      parts.push({ hl: true, text: match[1] ?? match[2] });
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < line.length) {
      parts.push({ hl: false, text: line.slice(lastIdx) });
    }

    return parts
      .map((part, idx) => {
        let escaped = escapeHtml(part.text);
        const isLast = idx === parts.length - 1;
        if (trimEndPunct && isLast && /[？！]$/.test(escaped)) {
          escaped = escaped.slice(0, -1) + `<span class="cc-qmark">${escaped.slice(-1)}</span>`;
        }
        return part.hl ? `<span class="${highlightClass}">${escaped}</span>` : escaped;
      })
      .join('');
  };

  return lines.map(formatLine).join('<br/>');
}

/**
 * Scales font size smoothly based on visual unit count, clamping strictly at minSize.
 */
export function scaleFont(text, { idealUnits = 5.5, maxPx = 156, minPx = 56, multiline = false, maxUnitsPerLine = 6.5 } = {}) {
  const lines = multiline ? smartBreakLines(text, maxUnitsPerLine) : [String(text ?? '')];
  const widest = Math.max(...lines.map((l) => measureVisualUnits(l)), 1);
  if (widest <= idealUnits) return Math.round(maxPx);
  const scaled = maxPx * (idealUnits / widest) ** 0.88;
  return Math.max(Math.round(minPx), Math.round(scaled));
}

function discoverCachedFontFaces() {
  const dirs = [
    process.env.COVER_CRAFT_FONT_DIR,
    path.join(os.homedir(), '.cache', 'cover-craft', 'fonts'),
  ].filter(Boolean);

  const faces = [];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      const full = path.join(dir, file);
      const lower = file.toLowerCase();
      if (lower.includes('notosanssc') && (lower.endsWith('.woff2') || lower.endsWith('.ttf') || lower.endsWith('.otf'))) {
        faces.push(`@font-face { font-family: 'CC-CJK-Heavy'; src: url('${pathToFileURL(full).href}'); font-weight: 900; font-display: block; }`);
      }
      if (lower.includes('archivoblack') && (lower.endsWith('.woff2') || lower.endsWith('.ttf') || lower.endsWith('.otf'))) {
        faces.push(`@font-face { font-family: 'CC-Latin-Heavy'; src: url('${pathToFileURL(full).href}'); font-weight: 900; font-display: block; }`);
      }
    }
  }
  return faces.join('\n');
}

export function getTypographyHeadHtml({ webfonts = false } = {}) {
  const googleLink = webfonts
    ? `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Noto+Sans+SC:wght@900&display=swap" rel="stylesheet" />`
    : '';

  const cachedFaces = discoverCachedFontFaces();

  return `${googleLink}
<style id="cc-typography">
${cachedFaces}
@font-face {
  font-family: 'CC-Latin-Local';
  src: local('Archivo Black'), local('ArchivoBlack-Regular'), local('Arial Black'), local('Arial-Black'),
       local('Helvetica Neue Condensed Black'), local('Impact');
  font-weight: 900;
}
@font-face {
  font-family: 'CC-CJK-Local';
  src: local('Noto Sans CJK SC Black'), local('Noto Sans SC Black'), local('Source Han Sans SC Heavy'),
       local('HarmonyOS Sans SC Black'), local('Alibaba PuHuiTi 3.0 105 Heavy'), local('AlibabaPuHuiTi-3-105-Heavy'),
       local('Hiragino Sans CNS W6'), local('Hiragino Sans GB W6'), local('PingFang SC Semibold'),
       local('PingFangSC-Semibold'), local('Heiti SC Medium'), local('Microsoft YaHei Bold');
  font-weight: 900;
}
:root {
  --cc-font-display: 'CC-Latin-Heavy', 'Archivo Black', 'CC-Latin-Local', 'CC-CJK-Heavy', 'Noto Sans SC', 'CC-CJK-Local',
                     'Noto Sans CJK SC', 'Source Han Sans SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Arial Black', sans-serif;
  --cc-font-mono: 'JetBrains Mono', 'SF Mono', 'Menlo', 'Consolas', var(--cc-font-display);
}
html, body {
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}
.cc-canvas {
  font-family: var(--cc-font-display);
  font-weight: 900;
}
/* Optical reinforcement when OS falls back to PingFang SC Semibold (600) instead of native 900 Black */
html.cc-synth-heavy .cc-heavy {
  -webkit-text-stroke: 0.022em currentColor;
  paint-order: stroke fill;
}
html.cc-synth-heavy .cc-heavy-lg {
  -webkit-text-stroke: 0.026em currentColor;
  paint-order: stroke fill;
}
.cc-qmark {
  display: inline-block;
  margin-right: -0.22em;
}
.cc-num {
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
}
</style>`;
}

/**
 * Embedded pre-screenshot auto-fit & safe-zone clamp runtime.
 * Guarantees single-line hooks never wrap unexpectedly and rotated cards stay strictly inside safe zones.
 */
export function getRuntimeFitScript(formatSpec) {
  const safeCfg = JSON.stringify({
    width: formatSpec.width,
    height: formatSpec.height,
    minFont: formatSpec.minFont,
    brExclusion: formatSpec.brExclusion || null,
    margins: formatSpec.margins || { left: 0, right: 0, top: 0, bottom: 0 },
  });

  return `<script id="cc-runtime-fit">
(function() {
  const SPEC = ${safeCfg};

  function detectHeavyFont() {
    try {
      const hasNativeHeavy =
        (document.fonts && document.fonts.check('900 72px "CC-CJK-Heavy"')) ||
        (document.fonts && document.fonts.check('900 72px "Noto Sans SC"')) ||
        (document.fonts && document.fonts.check('900 72px "Noto Sans CJK SC"')) ||
        (document.fonts && document.fonts.check('900 72px "Source Han Sans SC"'));
      if (!hasNativeHeavy) {
        document.documentElement.classList.add('cc-synth-heavy');
      } else {
        document.documentElement.classList.remove('cc-synth-heavy');
      }
    } catch (_) {
      document.documentElement.classList.add('cc-synth-heavy');
    }
  }

  function measureContentRect(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect();
  }

  function fitElements() {
    // 1. Single-line auto-fit (measures true glyph content width via Range, immune to block clientWidth stretching)
    document.querySelectorAll('[data-autofit="single"]').forEach((el) => {
      el.style.whiteSpace = 'nowrap';
      const parentW = el.parentElement ? el.parentElement.clientWidth : SPEC.width;
      const attrMax = Number(el.getAttribute('data-max-width')) || 0;
      const maxW = attrMax > 0 ? attrMax : parentW;
      if (!maxW) return;
      let size = parseFloat(getComputedStyle(el).fontSize) || SPEC.minFont;
      const floor = Math.max(SPEC.minFont, Number(el.getAttribute('data-min-font')) || SPEC.minFont);
      let guard = 48;
      while (guard-- > 0 && measureContentRect(el).width > maxW + 2 && size > floor) {
        size = Math.max(floor, size - 2);
        el.style.fontSize = size + 'px';
      }
      if (measureContentRect(el).width > maxW + 4) {
        el.style.letterSpacing = '-0.04em';
      }
    });

    // 2. Box-constrained auto-fit (multi-line headlines/cards)
    document.querySelectorAll('[data-autofit="box"]').forEach((el) => {
      const maxH = Number(el.getAttribute('data-max-height')) || el.clientHeight;
      const maxW = Number(el.getAttribute('data-max-width')) || el.clientWidth;
      let size = parseFloat(getComputedStyle(el).fontSize) || SPEC.minFont;
      const floor = Math.max(SPEC.minFont, Number(el.getAttribute('data-min-font')) || SPEC.minFont);
      let guard = 48;
      while (guard-- > 0 && size > floor) {
        const cr = measureContentRect(el);
        if ((!maxW || cr.width <= maxW + 4) && (!maxH || cr.height <= maxH + 4)) break;
        size = Math.max(floor, size - 2);
        el.style.fontSize = size + 'px';
      }
    });

    // 3. Safe-zone boundary clamp for rotated/floating cards
    document.querySelectorAll('[data-safe-clamp="true"]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (!r || r.width < 2 || r.height < 2) return;
      const padL = Math.max(12, (SPEC.margins.left || 0) + 4);
      const padR = Math.max(12, (SPEC.margins.right || 0) + 4);
      const padT = Math.max(12, (SPEC.margins.top || 0) + 4);
      const padB = Math.max(12, (SPEC.margins.bottom || 0) + 4);
      let dx = 0;
      let dy = 0;
      if (r.left < padL) dx = padL - r.left;
      else if (r.right > SPEC.width - padR) dx = (SPEC.width - padR) - r.right;
      if (r.top < padT) dy = padT - r.top;
      else if (r.bottom > SPEC.height - padB) dy = (SPEC.height - padB) - r.bottom;

      // Also avoid bottom-right duration timestamp exclusion if intersecting
      if (SPEC.brExclusion) {
        const nr = { left: r.left + dx, right: r.right + dx, top: r.top + dy, bottom: r.bottom + dy };
        const z = SPEC.brExclusion;
        if (nr.right > z.x1 && nr.left < z.x2 && nr.bottom > z.y1 && nr.top < z.y2) {
          const pushUp = nr.bottom - (z.y1 - 8);
          const pushLeft = nr.right - (z.x1 - 8);
          if (pushUp <= pushLeft && nr.top - pushUp >= padT) dy -= pushUp;
          else if (nr.left - pushLeft >= padL) dx -= pushLeft;
        }
      }

      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        const baseTransform = el.style.transform || (getComputedStyle(el).transform !== 'none' ? getComputedStyle(el).transform : '');
        el.style.transform = 'translate(' + Math.round(dx) + 'px, ' + Math.round(dy) + 'px) ' + baseTransform;
      }
    });
  }

  function runAll() {
    detectHeavyFont();
    fitElements();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAll);
  } else {
    runAll();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(runAll);
  }
  window.__ccRunFit = runAll;
})();
</script>`;
}
