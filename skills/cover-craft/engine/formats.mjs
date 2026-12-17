/**
 * Cover-Craft v2 · Multi-Platform Format Specifications & Shared Component CSS
 */

import path from 'node:path';
import { getTypographyHeadHtml, getRuntimeFitScript, escapeHtml } from './typography.mjs';
import { getSkinCssVars, renderSkinDecor } from './skins.mjs';

export const DEFAULT_FORMATS = ['16x9', '4x3', 'xhs', 'douyin'];

export const FORMAT_SPECS = {
  '16x9': {
    key: '16x9',
    filename: 'cover_16x9_1920x1080.html',
    pngName: 'cover_16x9_1920x1080.png',
    label: '16:9 Landscape (YouTube / Bilibili / X)',
    orientation: 'landscape',
    width: 1920,
    height: 1080,
    minFont: 52,
    maxCopyUnits: 28,
    brExclusion: { x1: 1670, y1: 970, x2: 1920, y2: 1080 }, // 250x110
    margins: { left: 0, right: 0, top: 0, bottom: 0 },
    safePad: { top: 64, right: 86, bottom: 128, left: 86 },
  },
  '4x3': {
    key: '4x3',
    filename: 'cover_4x3_1440x1080.html',
    pngName: 'cover_4x3_1440x1080.png',
    label: '4:3 Feed (Bilibili)',
    orientation: 'landscape-compact',
    width: 1440,
    height: 1080,
    minFont: 52,
    maxCopyUnits: 27,
    brExclusion: { x1: 1180, y1: 970, x2: 1440, y2: 1080 }, // 260x110
    margins: { left: 0, right: 0, top: 0, bottom: 0 },
    safePad: { top: 58, right: 74, bottom: 128, left: 74 },
  },
  xhs: {
    key: 'xhs',
    filename: 'cover_3x4_xiaohongshu_1242x1660.html',
    pngName: 'cover_3x4_xiaohongshu_1242x1660.png',
    label: '3:4 Xiaohongshu (小红书)',
    orientation: 'portrait',
    width: 1242,
    height: 1660,
    minFont: 54,
    maxCopyUnits: 28,
    brExclusion: null,
    margins: { left: 80, right: 80, top: 80, bottom: 80 },
    safePad: { top: 114, right: 100, bottom: 108, left: 100 },
  },
  douyin: {
    key: 'douyin',
    filename: 'cover_3x4_douyin_1242x1660.html',
    pngName: 'cover_3x4_douyin_1242x1660.png',
    label: '3:4 Douyin (抖音)',
    orientation: 'portrait',
    width: 1242,
    height: 1660,
    minFont: 58,
    maxCopyUnits: 22,
    brExclusion: null,
    margins: { left: 80, right: 80, top: 158, bottom: 218 },
    safePad: { top: 206, right: 100, bottom: 252, left: 100 },
  },
  wechat: {
    key: 'wechat',
    filename: 'cover_6x7_wechat_1080x1260.html',
    pngName: 'cover_6x7_wechat_1080x1260.png',
    label: '6:7 WeChat Channels (视频号)',
    orientation: 'portrait',
    width: 1080,
    height: 1260,
    minFont: 52,
    maxCopyUnits: 22,
    brExclusion: null,
    margins: { left: 68, right: 68, top: 76, bottom: 92 },
    safePad: { top: 86, right: 78, bottom: 104, left: 78 },
  },
};

export function inferFormatKey(filenameOrKey, explicit) {
  if (explicit && FORMAT_SPECS[explicit]) return explicit;
  const lower = path.basename(String(filenameOrKey || '')).toLowerCase();
  if (FORMAT_SPECS[lower]) return lower;
  if (lower.includes('douyin') || lower.includes('_dy')) return 'douyin';
  if (lower.includes('xiaohongshu') || lower.includes('xhs')) return 'xhs';
  if (lower.includes('wechat') || lower.includes('6x7') || lower.includes('1080x1260')) return 'wechat';
  if (lower.includes('4x3') || lower.includes('1440x1080')) return '4x3';
  return '16x9';
}

export function wrapCoverDocument({
  skin,
  skeleton,
  formatSpec,
  extraCss = '',
  bodyHtml,
  webfonts = false,
  title = '',
  videoTitle = '',
  angle = '',
}) {
  const { width: W, height: H, safePad, minFont } = formatSpec;
  const keycapStickerRule = skin.keycapBottom ? `border-bottom: ${skin.keycapBottom};` : '';
  const keycapCardRule = skin.keycapCardBottom ? `border-bottom: ${skin.keycapCardBottom};` : '';
  const extraAttrs = [
    videoTitle ? `data-video-title="${escapeHtml(videoTitle)}"` : '',
    angle ? `data-angle="${escapeHtml(angle)}"` : '',
  ].filter(Boolean).join(' ');

  return `<!DOCTYPE html>
<html lang="zh-CN" data-skeleton="${escapeHtml(skeleton.code)}" data-skin="${escapeHtml(skin.code)}" data-format="${escapeHtml(formatSpec.key)}" ${extraAttrs}>
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(title || `${skeleton.code} × ${skin.code} (${formatSpec.key})`)}</title>
${getTypographyHeadHtml({ webfonts })}
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
  .cc-canvas {
    ${getSkinCssVars(skin)}
    position: relative;
    width: ${W}px;
    height: ${H}px;
    overflow: hidden;
    background: var(--cc-bg);
    color: var(--cc-ink);
  }
  .cc-safe {
    position: absolute;
    top: ${safePad.top}px;
    right: ${safePad.right}px;
    bottom: ${safePad.bottom}px;
    left: ${safePad.left}px;
    display: flex;
    flex-direction: column;
    z-index: 4;
  }
  .cc-hl { color: var(--cc-hl); }
  .cc-badge {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    background: var(--cc-badge-bg);
    color: var(--cc-badge-ink);
    border: var(--cc-badge-border);
    border-radius: 999px;
    padding: 12px 30px;
    font-size: ${Math.max(minFont + 2, 54)}px;
    font-weight: 900;
    line-height: 1.08;
    white-space: nowrap;
    box-shadow: 0 10px 24px rgba(0,0,0,0.16);
  }
  .cc-card {
    --cc-hl: var(--cc-card-hl);
    background: var(--cc-card-bg);
    color: var(--cc-card-ink);
    border: var(--cc-card-border);
    border-radius: var(--cc-radius);
    box-shadow: var(--cc-card-shadow);
    ${keycapCardRule}
  }
  .cc-card2 {
    --cc-hl: var(--cc-card2-hl);
    background: var(--cc-card2-bg);
    color: var(--cc-card2-ink);
    border: var(--cc-card2-border);
    border-radius: var(--cc-radius);
  }
  .cc-sticker {
    background: var(--cc-sticker-bg);
    color: var(--cc-sticker-ink);
    border: var(--cc-sticker-border);
    border-radius: calc(var(--cc-radius) * 0.85);
    box-shadow: var(--cc-sticker-shadow);
    ${keycapStickerRule}
  }
  .cc-footer-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background: var(--cc-card2-bg);
    color: var(--cc-card2-ink);
    border: var(--cc-card2-border);
    border-radius: 20px;
    padding: 16px 32px;
    font-size: ${Math.max(minFont + 2, 54)}px;
    font-weight: 900;
    line-height: 1.08;
    white-space: nowrap;
    box-shadow: 0 12px 28px rgba(0,0,0,0.22);
  }
  .cc-dot-live {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--cc-success);
    box-shadow: 0 0 14px var(--cc-success);
    flex-shrink: 0;
  }
  ${extraCss}
</style>
</head>
<body>
  <div class="cc-canvas">
    ${renderSkinDecor(skin, formatSpec)}
    ${bodyHtml}
  </div>
  ${getRuntimeFitScript(formatSpec)}
</body>
</html>`;
}
