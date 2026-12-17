/**
 * Cover-Craft v2 · Parametric Renderers for the 12 Classic High-CTR Skeletons (S01–S12)
 *
 * Upgraded with:
 * - Optional real visual anchors (brand logos/icons, UI screenshots) in every skeleton
 * - True portrait choreography for Xiaohongshu (3:4), Douyin (3:4), and WeChat Channels (6:7)
 * - Auto-fit typography attributes & safe-zone clamping for rotated cards
 */

import { escapeHtml, formatRichText, scaleFont, stripMarkup } from './typography.mjs';
import { renderVisualAnchor, resolveImageSrc } from './icons.mjs';

function s(slots, key, fallback = '') {
  const val = slots?.[key];
  return val !== undefined && val !== null && String(val).trim() !== '' ? String(val).trim() : fallback;
}

function renderOptionalLogo(ref, baseDir, size = 84, color = null) {
  if (!ref) return '';
  return renderVisualAnchor(ref, { baseDir, size, color, rounded: '20px' });
}

export const CLASSIC_SKELETONS = [
  // =========================================================================
  // S01 · split-card — 左文右卡数据牌
  // =========================================================================
  {
    code: 'S01',
    slug: 'split-card',
    zh: '左文右卡数据牌',
    hook: 'Series updates, A-vs-B comparison, consistent channel branding',
    render({ slots, skin, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '开源 157K★');
      const hookA = s(slots, 'hook_a', '关掉 IDE');
      const hookB = s(slots, 'hook_b', 'AI照样跑？');
      const heroMetric = s(slots, 'hero_metric', '41款AI');
      const proofBar = s(slots, 'proof_bar', 'Rust 独立守护');
      const brand = s(slots, 'brand', s(slots, 'sub_label', 'ORCA 实测'));
      const statusTag = s(slots, 'status_tag', '非套壳');
      const footer = s(slots, 'footer_pill', '');
      const oldLabel = s(slots, 'rival_label', '');
      const oldMetric = s(slots, 'rival_metric', '');
      const logo = slots?.logo || slots?.icon || null;
      const rot = skin.stickerRotate ?? -1.4;

      if (fmt === '16x9') {
        const h1Px = scaleFont(hookA, { idealUnits: 5.2, maxPx: 158, minPx: 92 });
        const h2Px = scaleFont(hookB, { idealUnits: 5.6, maxPx: 136, minPx: 84 });
        const metPx = scaleFont(heroMetric, { idealUnits: 4.8, maxPx: 168, minPx: 96 });
        const logoHtml = renderOptionalLogo(logo, baseDir, 88);

        return {
          bodyHtml: `
          <div class="cc-safe" style="flex-direction:row;align-items:center;justify-content:space-between;gap:56px;">
            <div style="flex:1.12;display:flex;flex-direction:column;align-items:flex-start;gap:30px;min-width:0;">
              ${badge ? `<div class="cc-badge" data-cover-block="true" data-autofit="single" data-max-width="920">${formatRichText(badge)}</div>` : ''}
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="940" style="font-size:${h1Px}px;line-height:1.05;letter-spacing:-0.03em;">${formatRichText(hookA)}</div>
              <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="padding:20px 42px;transform:rotate(${rot}deg);">
                <div data-autofit="single" data-max-width="880" style="font-size:${h2Px}px;line-height:1.06;">${formatRichText(hookB)}</div>
              </div>
              ${footer ? `<div class="cc-footer-pill" data-cover-block="true" style="margin-top:8px;"><span class="cc-dot-live"></span>${formatRichText(footer)}</div>` : ''}
            </div>
            <div style="flex:0.88;display:flex;flex-direction:column;gap:24px;min-width:0;">
              ${oldLabel && oldMetric ? `
              <div class="cc-card2" data-cover-block="true" style="padding:24px 36px;opacity:0.86;display:flex;align-items:center;justify-content:space-between;gap:20px;">
                <span style="font-size:${minF + 4}px;">${escapeHtml(oldLabel)}</span>
                <span style="font-size:${minF + 16}px;text-decoration:line-through;text-decoration-color:var(--cc-danger);text-decoration-thickness:7px;">${escapeHtml(oldMetric)}</span>
              </div>` : ''}
              <div class="cc-card" data-cover-block="true" style="padding:42px 44px;display:flex;flex-direction:column;gap:22px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:18px;">
                  <div style="display:flex;align-items:center;gap:18px;font-size:${minF + 8}px;">
                    ${logoHtml}
                    <span>${escapeHtml(brand)}</span>
                  </div>
                  ${statusTag ? `<span style="background:var(--cc-success);color:#061A12;padding:8px 22px;border-radius:14px;font-size:${minF}px;">${escapeHtml(statusTag)}</span>` : ''}
                </div>
                <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="680" style="font-size:${metPx}px;line-height:1.02;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
                <div data-autofit="single" data-max-width="680" style="font-size:${minF + 6}px;opacity:0.92;">${formatRichText(proofBar)}</div>
              </div>
            </div>
          </div>`,
        };
      }

      if (fmt === '4x3') {
        const h1Px = scaleFont(`${hookA} ${hookB}`, { idealUnits: 9.5, maxPx: 132, minPx: 78 });
        const metPx = scaleFont(heroMetric, { idealUnits: 5.0, maxPx: 152, minPx: 92 });
        const logoHtml = renderOptionalLogo(logo, baseDir, 84);
        return {
          bodyHtml: `
          <div class="cc-safe" style="justify-content:space-between;gap:28px;">
            <div style="display:flex;flex-direction:column;align-items:flex-start;gap:22px;">
              ${badge ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:22px;">
                <span class="cc-heavy-lg" data-cover-block="true" style="font-size:${h1Px}px;line-height:1.06;">${formatRichText(hookA)}</span>
                <span class="cc-sticker cc-heavy" data-cover-block="true" style="padding:14px 34px;font-size:${Math.round(h1Px * 0.92)}px;line-height:1.06;transform:rotate(${rot}deg);">${formatRichText(hookB)}</span>
              </div>
            </div>
            <div class="cc-card" data-cover-block="true" style="width:100%;max-width:1120px;padding:36px 44px;display:flex;align-items:center;justify-content:space-between;gap:32px;">
              <div style="display:flex;flex-direction:column;gap:14px;">
                <div style="display:flex;align-items:center;gap:16px;font-size:${minF + 6}px;">${logoHtml}<span>${escapeHtml(brand)}</span></div>
                <div style="font-size:${minF + 6}px;opacity:0.9;">${formatRichText(proofBar)}</div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;">
                ${statusTag ? `<span style="background:var(--cc-success);color:#061A12;padding:6px 20px;border-radius:12px;font-size:${minF}px;">${escapeHtml(statusTag)}</span>` : ''}
                <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="520" style="font-size:${metPx}px;line-height:1;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
              </div>
            </div>
          </div>`,
        };
      }

      // Portrait (xhs, douyin, wechat)
      const h1Px = scaleFont(hookA, { idealUnits: 5.5, maxPx: isDouyin ? 156 : 152, minPx: 88 });
      const h2Px = scaleFont(hookB, { idealUnits: 5.8, maxPx: isDouyin ? 136 : 132, minPx: 82 });
      const metPx = scaleFont(heroMetric, { idealUnits: 5.2, maxPx: 172, minPx: 100 });
      const logoHtml = renderOptionalLogo(logo, baseDir, 92);

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;align-items:stretch;gap:28px;">
          <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:24px;">
            ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true" data-autofit="single" data-max-width="980">${formatRichText(badge)}</div>` : ''}
            <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="1020" style="font-size:${h1Px}px;line-height:1.06;">${formatRichText(hookA)}</div>
            <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="margin:0 16px;padding:22px 42px;transform:rotate(${rot}deg);width:calc(100% - 32px);">
              <div data-autofit="single" data-max-width="920" style="font-size:${h2Px}px;line-height:1.08;">${formatRichText(hookB)}</div>
            </div>
          </div>
          <div class="cc-card" data-cover-block="true" style="padding:44px 44px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:22px;">
            <div style="display:flex;align-items:center;justify-content:center;gap:20px;width:100%;">
              ${logoHtml}
              <span style="font-size:${minF + 8}px;">${escapeHtml(brand)}</span>
              ${statusTag ? `<span style="background:var(--cc-success);color:#061A12;padding:8px 22px;border-radius:14px;font-size:${minF}px;">${escapeHtml(statusTag)}</span>` : ''}
            </div>
            <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="940" style="font-size:${metPx}px;line-height:1.02;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
            <div data-autofit="single" data-max-width="940" style="font-size:${minF + 6}px;opacity:0.92;">${formatRichText(proofBar)}</div>
          </div>
          ${!isDouyin && (footer || proofBar) ? `<div class="cc-footer-pill" data-cover-block="true"><span class="cc-dot-live"></span>${formatRichText(footer || badge)}</div>` : ''}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S02 · bipolar-split — 双极冲突分屏
  // =========================================================================
  {
    code: 'S02',
    slug: 'bipolar-split',
    zh: '双极冲突分屏',
    hook: 'Dead vs Alive / OFF vs ON instant 0.1s polarity contrast',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '开源 157K★ 实测');
      const hookA = s(slots, 'hook_a', '关掉IDE');
      const hookB = s(slots, 'hook_b', '照样狂跑！');
      const heroMetric = s(slots, 'hero_metric', '41款AI');
      const stampA = s(slots, 'label_a', '✕ 彻底关闭');
      const logoA = slots?.logo_a || 'cross';
      const logoB = slots?.logo_b || slots?.logo || 'bolt';

      if (!isPortrait) {
        const leftPx = scaleFont(hookA, { idealUnits: 4.8, maxPx: fmt === '4x3' ? 120 : 142, minPx: 78 });
        const metPx = scaleFont(heroMetric, { idealUnits: 4.8, maxPx: fmt === '4x3' ? 138 : 164, minPx: 88 });
        const rightPx = scaleFont(hookB, { idealUnits: 5.2, maxPx: fmt === '4x3' ? 98 : 114, minPx: 70 });

        return {
          bodyHtml: `
          <div data-cover-decor="true" style="position:absolute;inset:0;display:flex;">
            <div style="flex:1;background:var(--cc-card2-bg);border-right:8px solid var(--cc-hl);"></div>
            <div style="flex:1;background:var(--cc-card-bg);"></div>
          </div>
          ${badge ? `<div style="position:absolute;top:44px;left:50%;transform:translateX(-50%);z-index:8;"><div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div></div>` : ''}
          <div class="cc-safe" style="top:${badge ? 136 : 64}px;flex-direction:row;align-items:center;justify-content:space-between;gap:48px;">
            <div style="flex:1;color:var(--cc-card2-ink);display:flex;flex-direction:column;align-items:center;text-align:center;gap:26px;padding-right:20px;">
              <div style="width:136px;height:136px;border-radius:36px;background:rgba(255,42,59,0.14);border:4px solid var(--cc-danger);display:flex;align-items:center;justify-content:center;">
                ${renderVisualAnchor(logoA, { baseDir, size: 86, color: 'var(--cc-danger)' })}
              </div>
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${fmt === '4x3' ? 540 : 760}" style="font-size:${leftPx}px;line-height:1.05;">${formatRichText(hookA)}</div>
              <div data-cover-block="true" style="background:var(--cc-danger);color:#FFFFFF;padding:10px 28px;border-radius:16px;font-size:${minF + 2}px;">${escapeHtml(stampA)}</div>
            </div>
            <div style="flex:1;color:var(--cc-card-ink);display:flex;flex-direction:column;align-items:center;text-align:center;gap:24px;padding-left:20px;">
              <div style="width:136px;height:136px;border-radius:36px;background:rgba(16,245,160,0.16);border:4px solid var(--cc-success);display:flex;align-items:center;justify-content:center;">
                ${renderVisualAnchor(logoB, { baseDir, size: 86, color: 'var(--cc-success)' })}
              </div>
              <div class="cc-heavy-lg cc-num" data-cover-block="true" data-autofit="single" data-max-width="${fmt === '4x3' ? 540 : 760}" style="font-size:${metPx}px;line-height:1.02;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
              <div class="cc-sticker cc-heavy" data-cover-block="true" style="padding:16px 38px;font-size:${rightPx}px;line-height:1.06;">${formatRichText(hookB)}</div>
            </div>
          </div>`,
        };
      }

      // Portrait Top vs Bottom Split
      const splitY = isDouyin ? '47%' : '48%';
      const leftPx = scaleFont(hookA, { idealUnits: 5.5, maxPx: 144, minPx: 84 });
      const metPx = scaleFont(heroMetric, { idealUnits: 5.0, maxPx: 164, minPx: 96 });
      const rightPx = scaleFont(hookB, { idealUnits: 5.5, maxPx: 124, minPx: 78 });

      return {
        bodyHtml: `
        <div data-cover-decor="true" style="position:absolute;inset:0;display:flex;flex-direction:column;">
          <div style="height:${splitY};background:var(--cc-card2-bg);border-bottom:10px solid var(--cc-hl);"></div>
          <div style="flex:1;background:var(--cc-card-bg);"></div>
        </div>
        <div class="cc-safe" style="justify-content:space-between;gap:36px;">
          <div style="flex:1;color:var(--cc-card2-ink);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:22px;">
            ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
            <div style="display:flex;align-items:center;gap:24px;">
              ${renderVisualAnchor(logoA, { baseDir, size: 96, color: 'var(--cc-danger)' })}
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="860" style="font-size:${leftPx}px;line-height:1.05;">${formatRichText(hookA)}</div>
            </div>
            <div data-cover-block="true" style="background:var(--cc-danger);color:#FFFFFF;padding:10px 30px;border-radius:16px;font-size:${minF + 2}px;">${escapeHtml(stampA)}</div>
          </div>
          <div style="flex:1.1;color:var(--cc-card-ink);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:24px;">
            <div style="display:flex;align-items:center;gap:22px;">
              ${renderVisualAnchor(logoB, { baseDir, size: 104, color: 'var(--cc-success)' })}
              <div class="cc-heavy-lg cc-num" data-cover-block="true" data-autofit="single" data-max-width="840" style="font-size:${metPx}px;line-height:1.02;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
            </div>
            <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="padding:20px 44px;font-size:${rightPx}px;line-height:1.08;">${formatRichText(hookB)}</div>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S03 · center-diagram — 单主角居中图解
  // =========================================================================
  {
    code: 'S03',
    slug: 'center-diagram',
    zh: '单主角居中图解',
    hook: 'Architecture teardowns, system explainers, visual metaphors',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '开源 157K★ · Rust 后台守护');
      const nodeA = s(slots, 'node_a', 'IDE');
      const heroMetric = s(slots, 'hero_metric', '41款AI');
      const hookA = s(slots, 'hook_a', '关掉IDE');
      const hookB = s(slots, 'hook_b', 'AI照样跑？');
      const logoA = slots?.logo_a || null;
      const logoB = slots?.logo_b || slots?.logo || null;

      const hPx = scaleFont(`${hookA} ${hookB}`, { idealUnits: isPortrait ? 6.5 : 10, maxPx: isPortrait ? 126 : fmt === '4x3' ? 116 : 134, minPx: 74 });

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;align-items:center;gap:24px;">
          ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true" data-autofit="single" data-max-width="${formatSpec.width - 220}">${formatRichText(badge)}</div>` : '<div></div>'}
          <div style="display:flex;flex-direction:${isPortrait ? 'column' : 'row'};align-items:center;justify-content:center;gap:${isPortrait ? '28px' : '44px'};width:100%;">
            <div class="cc-card2" data-cover-block="true" style="padding:34px 48px;opacity:0.82;display:flex;align-items:center;gap:20px;">
              ${logoA ? renderVisualAnchor(logoA, { baseDir, size: 80 }) : ''}
              <span style="font-size:${Math.max(minF + 16, 72)}px;font-weight:900;">${escapeHtml(nodeA)}</span>
            </div>
            <div data-cover-decor="true" style="display:flex;flex-direction:${isPortrait ? 'column' : 'row'};align-items:center;gap:14px;">
              <div style="${isPortrait ? 'width:6px;height:42px;' : 'width:76px;height:6px;'}background:var(--cc-danger);opacity:0.7;border-radius:4px;"></div>
              <div style="width:82px;height:82px;border-radius:50%;background:rgba(255,42,59,0.18);border:5px solid var(--cc-danger);display:flex;align-items:center;justify-content:center;color:var(--cc-danger);font-size:54px;font-weight:900;">✕</div>
              <div style="${isPortrait ? 'width:6px;height:42px;' : 'width:76px;height:6px;'}background:var(--cc-success);border-radius:4px;"></div>
            </div>
            <div class="cc-card" data-cover-block="true" style="width:${isPortrait ? 330 : 320}px;height:${isPortrait ? 330 : 320}px;border-radius:50%;border:6px solid var(--cc-hl);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-shadow:0 0 64px rgba(255,150,0,0.28),var(--cc-card-shadow);">
              ${logoB ? renderVisualAnchor(logoB, { baseDir, size: 78 }) : ''}
              <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="260" style="font-size:${scaleFont(heroMetric, { idealUnits: 4.2, maxPx: 98, minPx: minF + 6 })}px;line-height:1.05;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:${isPortrait ? 'column' : 'row'};align-items:center;justify-content:center;gap:22px;width:100%;">
            <span class="cc-heavy-lg" data-cover-block="true" style="font-size:${hPx}px;line-height:1.06;">${formatRichText(hookA)}</span>
            <span class="cc-sticker cc-heavy" data-cover-block="true" style="padding:16px 38px;font-size:${hPx}px;line-height:1.06;">${formatRichText(hookB)}</span>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S04 · titan-numeral — 零卡片巨数压屏
  // =========================================================================
  {
    code: 'S04',
    slug: 'titan-numeral',
    zh: '零卡片巨数压屏',
    hook: 'Hero number proof (157K★, $0, 10x), zero-card IMAX punch',
    render({ slots, skin, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';

      const badge = s(slots, 'badge', '开源黑马 ORCA · 4万源码起底');
      const heroMetric = s(slots, 'hero_metric', '157K★');
      const hookA = s(slots, 'hook_a', '关掉IDE');
      const hookB = s(slots, 'hook_b', 'AI照样跑？');
      const proofBar = s(slots, 'proof_bar', '41款AI · Rust 独立守护');
      const logo = slots?.logo || slots?.icon || null;

      const numMax = fmt === '16x9' ? 280 : fmt === '4x3' ? 250 : 246;
      const numPx = scaleFont(heroMetric, { idealUnits: 4.6, maxPx: numMax, minPx: 146 });
      const ribbonText = isPortrait ? `${hookA}<br/>${hookB}` : `${hookA} · ${hookB}`;
      const ribPx = isPortrait
        ? scaleFont(hookB, { idealUnits: 6.2, maxPx: 122, minPx: 74 })
        : scaleFont(`${hookA} · ${hookB}`, { idealUnits: 10.5, maxPx: fmt === '4x3' ? 108 : 132, minPx: 68 });
      const rot = skin.stickerRotate || -1.6;

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;align-items:center;text-align:center;">
          ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true" data-autofit="single" data-max-width="${formatSpec.width - 220}">${formatRichText(badge)}</div>` : '<div></div>'}
          <div style="display:flex;align-items:center;justify-content:center;gap:28px;width:100%;">
            ${logo ? renderVisualAnchor(logo, { baseDir, size: isPortrait ? 132 : 164 }) : ''}
            <div class="cc-heavy-lg cc-num" data-cover-block="true" data-autofit="single" data-max-width="${formatSpec.width - 220}" style="font-size:${numPx}px;line-height:0.96;letter-spacing:-0.04em;">${formatRichText(heroMetric)}</div>
          </div>
          <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="width:${isPortrait ? 'calc(100% - 28px)' : '96%'};padding:${isPortrait ? '26px 36px' : '22px 48px'};transform:rotate(${rot}deg);">
            <div ${isPortrait ? '' : `data-autofit="single" data-max-width="${formatSpec.width - 290}"`} style="font-size:${ribPx}px;line-height:1.12;">${isPortrait ? `${formatRichText(hookA)}<br/>${formatRichText(hookB)}` : formatRichText(`${hookA} · ${hookB}`)}</div>
          </div>
          ${proofBar && !isDouyin ? `<div class="cc-footer-pill" data-cover-block="true" style="${fmt === '4x3' ? 'align-self:flex-start;' : ''}">${formatRichText(proofBar)}</div>` : '<div></div>'}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S05 · kinetic-bands — 三段通栏大字报
  // =========================================================================
  {
    code: 'S05',
    slug: 'kinetic-bands',
    zh: '三段通栏大字报',
    hook: 'Short-form stop-scroll, bold hot takes, 5-meter billboard readability',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '157K★ ORCA');
      const hookA = s(slots, 'hook_a', '关掉IDE ✕');
      const hookB = s(slots, 'hook_b', 'AI照样狂跑！');
      const heroMetric = s(slots, 'hero_metric', '41款AI');
      const proofBar = s(slots, 'proof_bar', 'Rust守护');
      const logo = slots?.logo || slots?.icon || null;

      if (!isPortrait) {
        const b1Px = scaleFont(hookA, { idealUnits: 6.5, maxPx: fmt === '4x3' ? 126 : 148, minPx: 82 });
        const b2Px = scaleFont(hookB, { idealUnits: 7.2, maxPx: fmt === '4x3' ? 156 : 196, minPx: 98 });
        const b3Text = `${heroMetric} / ${proofBar}`;
        const b3Px = scaleFont(b3Text, { idealUnits: 10, maxPx: fmt === '4x3' ? 92 : 108, minPx: 64 });

        return {
          bodyHtml: `
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;z-index:4;">
            <div style="flex:0.95;padding:0 84px;display:flex;align-items:center;justify-content:space-between;gap:28px;">
              <div style="display:flex;align-items:center;gap:24px;">
                ${logo ? renderVisualAnchor(logo, { baseDir, size: 96 }) : ''}
                <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${fmt === '4x3' ? 860 : 1220}" style="font-size:${b1Px}px;line-height:1.04;">${formatRichText(hookA)}</div>
              </div>
              ${badge ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
            </div>
            <div data-cover-decor="true" style="flex:1.25;background:var(--cc-sticker-bg);color:var(--cc-sticker-ink);border-top:8px solid var(--cc-ink);border-bottom:8px solid var(--cc-ink);padding:0 84px;display:flex;align-items:center;">
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${formatSpec.width - 170}" style="font-size:${b2Px}px;line-height:1.02;">${formatRichText(hookB)}</div>
            </div>
            <div style="flex:0.85;padding:0 300px 0 84px;display:flex;align-items:center;">
              <div class="cc-heavy" data-cover-block="true" data-autofit="single" data-max-width="${formatSpec.width - 390}" style="font-size:${b3Px}px;line-height:1.08;"><span style="color:var(--cc-hl);">${escapeHtml(heroMetric)}</span> <span style="opacity:0.65;">/</span> ${escapeHtml(proofBar)}</div>
            </div>
          </div>`,
        };
      }

      // Portrait 3-Band inside safe margins
      const b1Px = scaleFont(hookA, { idealUnits: 6.0, maxPx: 146, minPx: 84 });
      const b2Px = scaleFont(hookB, { idealUnits: 5.8, maxPx: 162, minPx: 94 });
      const b3Px = Math.max(minF + 18, 76);

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:24px;">
          <div class="cc-card2" data-cover-block="true" style="flex:0.85;padding:28px 36px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;">
            ${badge && !isDouyin ? `<div class="cc-badge">${formatRichText(badge)}</div>` : ''}
            <div class="cc-heavy-lg" data-autofit="single" data-max-width="960" style="font-size:${b1Px}px;line-height:1.06;">${formatRichText(hookA)}</div>
          </div>
          <div class="cc-sticker" data-cover-block="true" style="flex:1.25;padding:36px 38px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;">
            <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="960" style="font-size:${b2Px}px;line-height:1.04;">${formatRichText(heroMetric)}</div>
            <div class="cc-heavy-lg" data-autofit="single" data-max-width="960" style="font-size:${Math.round(b2Px * 0.88)}px;line-height:1.06;">${formatRichText(hookB)}</div>
          </div>
          <div class="cc-card" data-cover-block="true" style="flex:0.68;padding:24px 36px;display:flex;align-items:center;justify-content:center;gap:20px;text-align:center;">
            ${logo ? renderVisualAnchor(logo, { baseDir, size: 78 }) : '<span class="cc-dot-live"></span>'}
            <div class="cc-heavy" data-autofit="single" data-max-width="860" style="font-size:${b3Px}px;line-height:1.08;">${formatRichText(proofBar)}</div>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S06 · ui-arrow — 真实界面红箭批注
  // =========================================================================
  {
    code: 'S06',
    slug: 'ui-arrow',
    zh: '真实界面红箭批注',
    hook: 'Hands-on tests, shocking software discoveries, native YouTube realism',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const hookA = s(slots, 'hook_a', '点了{关闭}');
      const badge = s(slots, 'badge', '开源 157K★');
      const proofBar = s(slots, 'proof_bar', 'Rust 后台独立守护');
      const hookB = s(slots, 'hook_b', '41款AI照样狂跑！');
      const footer = s(slots, 'footer_pill', '');
      const screenshotSrc = slots?.screenshot ? resolveImageSrc(slots.screenshot, baseDir) : null;
      const logo = slots?.logo || slots?.icon || null;

      const windowInnerBody = screenshotSrc
        ? `<div style="flex:1;position:relative;overflow:hidden;"><img src="${escapeHtml(screenshotSrc)}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top left;display:block;" data-cover-decor="true"/></div>`
        : `<div style="flex:1;display:grid;grid-template-columns:${isPortrait ? '190px' : '260px'} 1fr;">
            <div style="border-right:2px solid rgba(255,255,255,0.08);padding:32px 24px;display:flex;flex-direction:column;gap:22px;">
              <div style="height:22px;width:82%;border-radius:11px;background:#334155;"></div>
              <div style="height:22px;width:64%;border-radius:11px;background:#1E293B;"></div>
              <div style="height:22px;width:74%;border-radius:11px;background:#1E293B;"></div>
              <div style="height:22px;width:54%;border-radius:11px;background:#1E293B;"></div>
            </div>
            <div style="padding:38px 42px;display:flex;flex-direction:column;gap:26px;">
              <div style="display:flex;gap:18px;"><div style="height:26px;width:170px;border-radius:13px;background:var(--cc-hl);"></div><div style="height:26px;width:290px;border-radius:13px;background:#E2E8F0;"></div></div>
              <div style="display:flex;gap:18px;"><div style="height:26px;width:390px;border-radius:13px;background:var(--cc-success);"></div><div style="height:26px;width:150px;border-radius:13px;background:#94A3B8;"></div></div>
              <div style="display:flex;gap:18px;"><div style="height:26px;width:240px;border-radius:13px;background:#64748B;"></div><div style="height:26px;width:320px;border-radius:13px;background:#F8FAFC;"></div></div>
            </div>
          </div>`;

      if (!isPortrait) {
        const is43 = fmt === '4x3';
        const topPx = scaleFont(hookA, { idealUnits: 4.5, maxPx: is43 ? 134 : 148, minPx: 86 });
        const payPx = scaleFont(hookB, { idealUnits: 7.5, maxPx: is43 ? 108 : 124, minPx: 72 });
        const winLeft = is43 ? 74 : 165;
        const winW = is43 ? 1040 : 1310;
        const cardLeft = is43 ? 96 : 310;
        const cardW = is43 ? 1040 : 1190;
        const hookLeft = is43 ? 400 : 515;
        const cx = is43 ? 126 : 218;
        const arrowStart = is43 ? 388 : 500;

        return {
          bodyHtml: `
          <div class="cc-heavy-lg" data-cover-block="true" style="position:absolute;top:54px;left:${hookLeft}px;z-index:6;font-size:${topPx}px;line-height:1;">${formatRichText(hookA)}</div>
          ${badge ? `<div style="position:absolute;top:76px;right:${is43 ? 70 : 86}px;z-index:6;"><div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div></div>` : ''}
          <div data-cover-decor="true" style="position:absolute;top:252px;left:${winLeft}px;width:${winW}px;height:640px;transform:rotate(-3.1deg);z-index:3;border-radius:34px;padding:16px;background:linear-gradient(165deg,#2D333D 0%,#14181F 100%);box-shadow:0 34px 74px rgba(0,0,0,0.45);">
            <div style="width:100%;height:100%;border-radius:22px;overflow:hidden;background:#0B0E14;display:flex;flex-direction:column;">
              <div style="height:82px;background:#161B24;border-bottom:2px solid rgba(255,255,255,0.08);display:flex;align-items:center;padding:0 30px;gap:18px;">
                <div style="width:34px;height:34px;border-radius:50%;background:#FF3B30;color:#4A0505;font-size:24px;font-weight:900;display:flex;align-items:center;justify-content:center;">×</div>
                <div style="width:34px;height:34px;border-radius:50%;background:#FFBD2E;"></div>
                <div style="width:34px;height:34px;border-radius:50%;background:#27C93F;"></div>
                <div style="margin-left:64px;width:360px;height:26px;border-radius:99px;background:#0B0E14;border:2px solid #2A3242;"></div>
                ${logo ? `<div style="margin-left:auto;">${renderVisualAnchor(logo, { baseDir, size: 48 })}</div>` : ''}
              </div>
              ${windowInnerBody}
            </div>
          </div>
          <svg viewBox="0 0 ${formatSpec.width} ${formatSpec.height}" style="position:absolute;inset:0;pointer-events:none;z-index:8;" data-cover-decor="true">
            <ellipse cx="${cx}" cy="352" rx="52" ry="42" fill="none" stroke="var(--cc-danger)" stroke-width="11"/>
            <path d="M ${arrowStart} 172 C ${arrowStart - 130} 164, ${cx + 50} 214, ${cx + 16} 294" fill="none" stroke="var(--cc-danger)" stroke-width="14" stroke-linecap="round"/>
            <path d="M ${cx - 6} 254 L ${cx + 12} 304 L ${cx + 60} 280" fill="none" stroke="var(--cc-danger)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="cc-sticker" data-cover-block="true" data-safe-clamp="true" style="position:absolute;left:${cardLeft}px;bottom:128px;width:${cardW}px;z-index:9;transform:rotate(1.5deg);padding:26px 44px 32px;">
            <div style="display:inline-flex;align-items:center;gap:14px;background:#0D1015;color:#FFFFFF;border-radius:14px;padding:8px 24px;font-size:${minF}px;margin-bottom:14px;"><span class="cc-dot-live"></span>${escapeHtml(proofBar)}</div>
            <div class="cc-heavy-lg" data-autofit="single" data-max-width="${cardW - 92}" style="font-size:${payPx}px;line-height:1.05;">${formatRichText(hookB)}</div>
          </div>`,
        };
      }

      // Portrait (xhs / douyin / wechat)
      const topY = isDouyin ? 212 : 236;
      const winY = isDouyin ? 446 : 468;
      const cardY = isDouyin ? 902 : 924;
      const ellY = winY + 86;
      const payLines = formatRichText(hookB, { maxUnitsPerLine: 5.8 });

      return {
        bodyHtml: `
        ${badge && !isDouyin ? `<div style="position:absolute;top:96px;left:50%;transform:translateX(-50%);z-index:6;"><div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div></div>` : ''}
        <div class="cc-heavy-lg" data-cover-block="true" style="position:absolute;top:${topY}px;left:396px;z-index:6;font-size:158px;line-height:1;">${formatRichText(hookA)}</div>
        <div data-cover-decor="true" style="position:absolute;top:${winY}px;left:96px;right:96px;height:560px;transform:rotate(-2.8deg);z-index:3;border-radius:32px;padding:15px;background:linear-gradient(165deg,#2D333D 0%,#14181F 100%);box-shadow:0 32px 68px rgba(0,0,0,0.44);">
          <div style="width:100%;height:100%;border-radius:20px;overflow:hidden;background:#0B0E14;display:flex;flex-direction:column;">
            <div style="height:78px;background:#161B24;border-bottom:2px solid rgba(255,255,255,0.08);display:flex;align-items:center;padding:0 26px;gap:16px;">
              <div style="width:32px;height:32px;border-radius:50%;background:#FF3B30;color:#4A0505;font-size:22px;font-weight:900;display:flex;align-items:center;justify-content:center;">×</div>
              <div style="width:32px;height:32px;border-radius:50%;background:#FFBD2E;"></div>
              <div style="width:32px;height:32px;border-radius:50%;background:#27C93F;"></div>
            </div>
            ${windowInnerBody}
          </div>
        </div>
        <svg viewBox="0 0 ${formatSpec.width} ${formatSpec.height}" style="position:absolute;inset:0;pointer-events:none;z-index:8;" data-cover-decor="true">
          <ellipse cx="148" cy="${ellY}" rx="46" ry="38" fill="none" stroke="var(--cc-danger)" stroke-width="11"/>
          <path d="M 382 ${topY + 116} C 258 ${topY + 122}, 182 ${topY + 178}, 158 ${ellY - 54}" fill="none" stroke="var(--cc-danger)" stroke-width="14" stroke-linecap="round"/>
          <path d="M 134 ${ellY - 94} L 156 ${ellY - 46} L 202 ${ellY - 70}" fill="none" stroke="var(--cc-danger)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <div class="cc-sticker" data-cover-block="true" data-safe-clamp="true" style="position:absolute;left:108px;right:108px;top:${cardY}px;z-index:9;transform:rotate(1.4deg);padding:28px 36px 34px;text-align:center;">
          <div style="display:inline-flex;align-items:center;gap:14px;background:#0D1015;color:#FFFFFF;border-radius:14px;padding:8px 24px;font-size:${minF + 2}px;margin-bottom:16px;"><span class="cc-dot-live"></span>${escapeHtml(proofBar)}</div>
          <div class="cc-heavy-lg" data-autofit="box" data-max-width="940" data-max-height="310" style="font-size:132px;line-height:1.08;">${payLines}</div>
        </div>
        ${!isDouyin && footer ? `<div style="position:absolute;left:104px;right:104px;bottom:96px;z-index:8;"><div class="cc-footer-pill" data-cover-block="true" style="width:100%;">${formatRichText(footer)}</div></div>` : ''}`,
      };
    },
  },

  // =========================================================================
  // S07 · depth-cascade — 对角三层景深叠卡
  // =========================================================================
  {
    code: 'S07',
    slug: 'depth-cascade',
    zh: '对角三层景深叠卡',
    hook: 'Layered architecture evolution, Apple/Linear-grade Z-depth polish',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '开源 157K★ ORCA');
      const hookA = s(slots, 'hook_a', '关掉 IDE');
      const proofBar = s(slots, 'proof_bar', 'Rust 后台独立接管');
      const heroMetric = s(slots, 'hero_metric', '41款AI');
      const hookB = s(slots, 'hook_b', '照样后台狂跑！');
      const logo = slots?.logo || slots?.icon || null;

      if (!isPortrait) {
        const is43 = fmt === '4x3';
        const metPx = scaleFont(heroMetric, { idealUnits: 4.8, maxPx: is43 ? 148 : 172, minPx: 92 });
        const payPx = scaleFont(hookB, { idealUnits: 6.8, maxPx: is43 ? 88 : 104, minPx: 64 });

        return {
          bodyHtml: `
          ${badge ? `<div style="position:absolute;top:64px;right:84px;z-index:8;"><div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div></div>` : ''}
          <div class="cc-card2" data-cover-block="true" data-cover-layer="1" style="position:absolute;top:110px;left:84px;width:${is43 ? 660 : 820}px;padding:34px 44px;z-index:2;opacity:0.84;">
            <div style="font-size:${minF + 26}px;display:flex;align-items:center;gap:18px;"><span style="color:var(--cc-danger);">✕</span><span style="text-decoration:line-through;text-decoration-color:var(--cc-danger);text-decoration-thickness:6px;">${escapeHtml(stripMarkup(hookA))}</span></div>
          </div>
          <div class="cc-card2" data-cover-block="true" data-cover-layer="2" style="position:absolute;top:276px;left:${is43 ? 210 : 320}px;width:${is43 ? 820 : 980}px;padding:38px 48px;z-index:3;border:4px solid var(--cc-hl);box-shadow:0 24px 56px rgba(0,0,0,0.4);">
            <div style="font-size:${minF + 18}px;display:flex;align-items:center;gap:18px;"><span class="cc-dot-live"></span><span>${escapeHtml(proofBar)}</span></div>
          </div>
          <div class="cc-card" data-cover-block="true" data-cover-layer="3" style="position:absolute;top:450px;left:${is43 ? 340 : 560}px;width:${is43 ? 980 : 1180}px;padding:44px 54px;z-index:5;display:flex;flex-direction:column;gap:24px;">
            <div style="display:flex;align-items:center;gap:26px;">
              ${logo ? renderVisualAnchor(logo, { baseDir, size: 108 }) : ''}
              <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="${is43 ? 760 : 940}" style="font-size:${metPx}px;line-height:1;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
            </div>
            <div class="cc-sticker cc-heavy" style="padding:18px 38px;align-self:flex-start;">
              <div data-autofit="single" data-max-width="${is43 ? 820 : 1020}" style="font-size:${payPx}px;line-height:1.06;">${formatRichText(hookB)}</div>
            </div>
          </div>`,
        };
      }

      // Portrait Telescopic Stack
      const metPx = scaleFont(heroMetric, { idealUnits: 5.0, maxPx: 168, minPx: 98 });
      const payPx = scaleFont(hookB, { idealUnits: 6.2, maxPx: 108, minPx: 68 });

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:center;align-items:center;gap:0;">
          ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true" style="margin-bottom:34px;">${formatRichText(badge)}</div>` : ''}
          <div class="cc-card2" data-cover-block="true" data-cover-layer="1" style="width:84%;padding:32px 38px;opacity:0.86;z-index:2;">
            <div style="font-size:${minF + 20}px;display:flex;align-items:center;justify-content:center;gap:16px;"><span style="color:var(--cc-danger);">✕</span><span style="text-decoration:line-through;text-decoration-color:var(--cc-danger);text-decoration-thickness:6px;">${escapeHtml(stripMarkup(hookA))}</span></div>
          </div>
          <div class="cc-card2" data-cover-block="true" data-cover-layer="2" style="width:92%;margin-top:-14px;padding:36px 40px;border:4px solid var(--cc-hl);z-index:3;box-shadow:0 20px 48px rgba(0,0,0,0.34);">
            <div data-autofit="single" data-max-width="860" style="font-size:${minF + 12}px;display:flex;align-items:center;justify-content:center;gap:16px;"><span class="cc-dot-live"></span><span>${escapeHtml(proofBar)}</span></div>
          </div>
          <div class="cc-card" data-cover-block="true" data-cover-layer="3" style="width:100%;margin-top:-14px;padding:48px 44px;z-index:5;display:flex;flex-direction:column;align-items:center;text-align:center;gap:26px;">
            <div style="display:flex;align-items:center;justify-content:center;gap:22px;">
              ${logo ? renderVisualAnchor(logo, { baseDir, size: 104 }) : ''}
              <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="860" style="font-size:${metPx}px;line-height:1;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
            </div>
            <div class="cc-sticker cc-heavy" style="padding:20px 38px;width:100%;">
              <div data-autofit="single" data-max-width="880" style="font-size:${payPx}px;line-height:1.08;">${formatRichText(hookB)}</div>
            </div>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S08 · benchmark-bars — 实测双轨柱状对比
  // =========================================================================
  {
    code: 'S08',
    slug: 'benchmark-bars',
    zh: '实测双轨柱状对比',
    hook: 'Speed/cost/performance benchmarks (17% cut vs 100% full bar)',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const hookA = s(slots, 'hook_a', '关掉IDE {实测}');
      const badge = s(slots, 'badge', '157K★');
      const labelA = s(slots, 'label_a', '传统终端');
      const statA = s(slots, 'stat_a', '0% 存活');
      const noteA = s(slots, 'loser_note', '✕ 关窗即断');
      const labelB = s(slots, 'label_b', s(slots, 'proof_bar', 'Rust 后台守护'));
      const statB = s(slots, 'stat_b', '100%');
      const winText = `${s(slots, 'hero_metric', '41款AI')} ${s(slots, 'hook_b', '照样跑！')}`.trim();
      const statusTag = s(slots, 'status_tag', '全存活');
      const logoA = slots?.logo_a || null;
      const logoB = slots?.logo_b || slots?.logo || null;

      const titlePx = scaleFont(hookA, { idealUnits: 7.5, maxPx: isPortrait ? 124 : fmt === '4x3' ? 114 : 132, minPx: 76 });
      const barPx = scaleFont(winText, { idealUnits: 7.8, maxPx: isPortrait ? 102 : fmt === '4x3' ? 96 : 116, minPx: 68 });

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:${isPortrait ? '36px' : '28px'};">
          <div style="display:flex;flex-direction:${isPortrait ? 'column' : 'row'};align-items:${isPortrait ? 'flex-start' : 'center'};justify-content:space-between;gap:20px;">
            <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${isPortrait ? 1020 : formatSpec.width - 520}" style="font-size:${titlePx}px;line-height:1.06;">${formatRichText(hookA)}</div>
            ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
          </div>

          <div style="display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:${minF + 4}px;">
              <span data-cover-block="true" style="display:flex;align-items:center;gap:14px;opacity:0.88;">${logoA ? renderVisualAnchor(logoA, { baseDir, size: 58 }) : ''}${escapeHtml(labelA)}</span>
              <span data-cover-block="true" style="color:var(--cc-danger);">${escapeHtml(statA)}</span>
            </div>
            <div class="cc-card2" data-cover-block="true" style="height:${isPortrait ? 170 : 146}px;display:flex;align-items:center;overflow:hidden;position:relative;">
              <div style="width:18%;height:100%;background:rgba(148,163,184,0.28);border-right:10px solid var(--cc-danger);"></div>
              <div style="padding-left:32px;font-size:${minF + 10}px;color:var(--cc-danger);">${escapeHtml(noteA)}</div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:${minF + 4}px;">
              <span data-cover-block="true" style="display:flex;align-items:center;gap:14px;color:var(--cc-success);">${logoB ? renderVisualAnchor(logoB, { baseDir, size: 58 }) : ''}${escapeHtml(labelB)}</span>
              <span data-cover-block="true" style="color:var(--cc-hl);">${escapeHtml(statB)}</span>
            </div>
            <div class="cc-sticker" data-cover-block="true" style="height:${isPortrait ? 230 : 186}px;padding:0 42px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
              <div class="cc-heavy-lg" data-autofit="single" data-max-width="${isPortrait ? 720 : formatSpec.width - 520}" style="font-size:${barPx}px;line-height:1.04;">${formatRichText(winText)}</div>
              ${statusTag && !isPortrait ? `<span style="background:#0B0E14;color:#FFFFFF;padding:12px 28px;border-radius:16px;font-size:${minF + 2}px;white-space:nowrap;">${escapeHtml(statusTag)}</span>` : ''}
            </div>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S09 · bento-grid — 错位 2×2 苹果便当盒
  // =========================================================================
  {
    code: 'S09',
    slug: 'bento-grid',
    zh: '错位 2×2 苹果便当盒',
    hook: 'Apple Keynote aesthetic, 4 crisp parallel value props',
    render({ slots, skin, formatSpec, baseDir }) {
      const isPortrait = formatSpec.orientation === 'portrait';
      const minF = formatSpec.minFont;

      const t1Sub = s(slots, 'brand', 'ORCA 源码实测');
      const t1Main = s(slots, 'hook_a', '关掉IDE ✕');
      const t2Main = s(slots, 'stat_1', s(slots, 'badge', '157K★').replace(/^开源\s*/, ''));
      const t2Sub = s(slots, 'stat_1_label', 'GitHub 星标');
      const t3Main = s(slots, 'hero_metric', '41款AI');
      const t3Sub = s(slots, 'stat_2_label', '多模型并行');
      const t4Main = s(slots, 'hook_b', '照样狂跑！');
      const t4Sub = s(slots, 'proof_bar', 'Rust 后台独立守护');
      const logo = slots?.logo || slots?.icon || null;

      const tile3Style = skin.tile3Bg
        ? `background:${skin.tile3Bg};color:${skin.tile3Ink};`
        : '';
      const tile4Style = skin.tile4Bg
        ? `background:${skin.tile4Bg};color:${skin.tile4Ink};border:${skin.tile4Border};`
        : '';

      if (!isPortrait) {
        const is43 = formatSpec.key === '4x3';
        const wideMax = is43 ? 670 : 920;
        const narrowMax = is43 ? 460 : 580;
        return {
          bodyHtml: `
          <div class="cc-safe" style="gap:24px;">
            <div style="flex:1;display:grid;grid-template-columns:minmax(0,1.38fr) minmax(0,1fr);gap:24px;">
              <div class="cc-card" data-cover-block="true" style="min-width:0;padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between;">
                <div style="font-size:${minF + 2}px;opacity:0.82;">${escapeHtml(t1Sub)}</div>
                <div class="cc-heavy-lg" data-autofit="single" data-max-width="${wideMax}" style="font-size:128px;line-height:1.04;">${formatRichText(t1Main)}</div>
              </div>
              <div class="cc-card2" data-cover-block="true" style="min-width:0;padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between;">
                <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="${narrowMax}" style="font-size:126px;line-height:1;">${formatRichText(t2Main)}</div>
                <div style="font-size:${minF + 4}px;">${escapeHtml(t2Sub)}</div>
              </div>
            </div>
            <div style="flex:1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.38fr);gap:24px;">
              <div class="cc-sticker" data-cover-block="true" style="${tile3Style}min-width:0;padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between;">
                <div style="display:flex;align-items:center;gap:16px;">
                  ${logo ? renderVisualAnchor(logo, { baseDir, size: 72 }) : ''}
                  <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="${logo ? narrowMax - 92 : narrowMax}" style="font-size:120px;line-height:1;">${formatRichText(t3Main)}</div>
                </div>
                <div style="font-size:${minF + 4}px;">${escapeHtml(t3Sub)}</div>
              </div>
              <div class="cc-card2" data-cover-block="true" style="${tile4Style}min-width:0;padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between;border:4px solid var(--cc-hl);">
                <div class="cc-heavy-lg" data-autofit="single" data-max-width="${wideMax}" style="font-size:124px;line-height:1.04;color:var(--cc-hl);">${formatRichText(t4Main)}</div>
                <div data-autofit="single" data-max-width="${wideMax}" style="font-size:${minF + 4}px;">${escapeHtml(t4Sub)}</div>
              </div>
            </div>
          </div>`,
        };
      }

      // Portrait 3-Row Bento
      return {
        bodyHtml: `
        <div class="cc-safe" style="display:grid;grid-template-rows:1fr 1fr 1fr;gap:24px;">
          <div class="cc-card" data-cover-block="true" style="padding:34px 42px;display:flex;flex-direction:column;justify-content:center;gap:14px;">
            <div style="font-size:${minF + 2}px;opacity:0.84;">${escapeHtml(t1Sub)}</div>
            <div class="cc-heavy-lg" data-autofit="single" data-max-width="940" style="font-size:136px;line-height:1.05;">${formatRichText(t1Main)}</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
            <div class="cc-card2" data-cover-block="true" style="padding:32px 32px;display:flex;flex-direction:column;justify-content:space-between;">
              <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="430" style="font-size:112px;line-height:1;">${formatRichText(t2Main)}</div>
              <div data-autofit="single" data-max-width="430" style="font-size:${minF + 2}px;">${escapeHtml(t2Sub)}</div>
            </div>
            <div class="cc-sticker" data-cover-block="true" style="${tile3Style}padding:32px 32px;display:flex;flex-direction:column;justify-content:space-between;">
              <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="430" style="font-size:112px;line-height:1;">${formatRichText(t3Main)}</div>
              <div data-autofit="single" data-max-width="430" style="font-size:${minF + 2}px;">${escapeHtml(t3Sub)}</div>
            </div>
          </div>
          <div class="cc-card2" data-cover-block="true" style="${tile4Style}padding:34px 42px;display:flex;flex-direction:column;justify-content:center;gap:16px;border:4px solid var(--cc-hl);">
            <div class="cc-heavy-lg" data-autofit="single" data-max-width="940" style="font-size:132px;line-height:1.05;color:var(--cc-hl);">${formatRichText(t4Main)}</div>
            <div data-autofit="single" data-max-width="940" style="font-size:${minF + 4}px;">${escapeHtml(t4Sub)}</div>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S10 · spec-pillars — 顶幕底三联指标柱
  // =========================================================================
  {
    code: 'S10',
    slug: 'spec-pillars',
    zh: '顶幕底三联指标柱',
    hook: 'Deep industry teardowns, flagship specs, 3 parallel proof pillars',
    render({ slots, formatSpec, baseDir }) {
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = formatSpec.key === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '★ 开源黑马 ORCA · 深度实测 ★');
      const heroTitle = `${s(slots, 'hook_a', '关掉IDE')} {${stripMarkup(s(slots, 'hook_b', 'AI照样跑？'))}}`;
      const pillars = Array.isArray(slots?.pillars) && slots.pillars.length >= 3
        ? slots.pillars.slice(0, 3)
        : [
            { stat: s(slots, 'stat_1', '157K★'), label: s(slots, 'stat_1_label', 'GitHub星标'), color: '#D93800', icon: slots?.logo_a || null },
            { stat: s(slots, 'hero_metric', '41款'), label: s(slots, 'stat_2_label', 'AI并行调度'), color: '#1744FF', icon: slots?.logo || null },
            { stat: s(slots, 'stat_3', 'Rust'), label: s(slots, 'stat_3_label', '独立守护'), color: '#047857', icon: slots?.logo_b || null },
          ];

      if (!isPortrait) {
        const is43 = formatSpec.key === '4x3';
        const colMaxW = is43 ? 340 : 480;
        const titlePx = scaleFont(heroTitle, { idealUnits: 9.5, maxPx: is43 ? 116 : 142, minPx: 76 });
        const cols = pillars.map((p, idx) => {
          const barCol = p.color || ['#D93800', '#1744FF', '#047857'][idx];
          const statMaxW = p.icon ? colMaxW - 88 : colMaxW;
          return `<div class="cc-card2" data-cover-block="true" style="min-width:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:34px 20px 28px;position:relative;gap:14px;text-align:center;">
            <div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:18px;background:${barCol};"></div>
            <div style="display:flex;align-items:center;justify-content:center;gap:14px;">
              ${p.icon ? renderVisualAnchor(p.icon, { baseDir, size: 64 }) : ''}
              <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="${statMaxW}" style="font-size:108px;line-height:1;color:${barCol};">${escapeHtml(p.stat)}</div>
            </div>
            <div data-autofit="single" data-max-width="${colMaxW}" style="font-size:${minF + 4}px;">${escapeHtml(p.label)}</div>
          </div>`;
        }).join('');

        return {
          bodyHtml: `
          <div class="cc-safe" style="gap:28px;">
            <div class="cc-card" data-cover-block="true" style="flex:1.05;padding:36px 48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;">
              ${badge ? `<div style="font-size:${minF + 2}px;color:var(--cc-hl);">${escapeHtml(badge)}</div>` : ''}
              <div class="cc-heavy-lg" data-autofit="single" data-max-width="${formatSpec.width - 280}" style="font-size:${titlePx}px;line-height:1.06;">${formatRichText(heroTitle)}</div>
            </div>
            <div style="flex:0.95;display:grid;grid-template-columns:repeat(3,1fr);gap:26px;">${cols}</div>
          </div>`,
        };
      }

      // Portrait: Hero Banner + 3 horizontal spec power-strips (zero narrow-column cramming!)
      const rows = pillars.map((p, idx) => {
        const barCol = p.color || ['#FF5E1A', '#1744FF', '#00C980'][idx];
        return `<div class="cc-card2" data-cover-block="true" style="overflow:hidden;position:relative;padding:28px 40px 28px 52px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
          <div data-cover-decor="true" style="position:absolute;top:0;bottom:0;left:0;width:20px;background:${barCol};"></div>
          <div style="display:flex;align-items:center;gap:18px;">
            ${p.icon ? renderVisualAnchor(p.icon, { baseDir, size: 74 }) : ''}
            <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="460" style="font-size:112px;line-height:1;color:${barCol};">${escapeHtml(p.stat)}</div>
          </div>
          <div data-autofit="single" data-max-width="460" style="font-size:${minF + 10}px;">${escapeHtml(p.label)}</div>
        </div>`;
      }).join('');

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:24px;">
          <div class="cc-card" data-cover-block="true" style="padding:40px 40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;">
            ${badge && !isDouyin ? `<div data-autofit="single" data-max-width="940" style="font-size:${minF + 2}px;color:var(--cc-hl);">${escapeHtml(badge)}</div>` : ''}
            <div class="cc-heavy-lg" style="font-size:126px;line-height:1.1;">${formatRichText(s(slots, 'hook_a', '关掉IDE'))}<br/><span class="cc-hl">${formatRichText(s(slots, 'hook_b', 'AI照样跑？'))}</span></div>
          </div>
          <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:22px;">${rows}</div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S11 · chat-clash — 双气泡对话问答
  // =========================================================================
  {
    code: 'S11',
    slug: 'chat-clash',
    zh: '双气泡对话问答',
    hook: 'Social Q&A psychology, pain-point question -> reversal answer',
    render({ slots, formatSpec, baseDir }) {
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = formatSpec.key === 'douyin';
      const minF = formatSpec.minFont;

      const senderA = s(slots, 'sender_a', '传统 IDE 痛点');
      const bubbleA = s(slots, 'hook_a', '把 IDE 彻底关掉？');
      const senderB = s(slots, 'badge', '★ ORCA 开源 157K · Rust 守护');
      const bubbleB = `${s(slots, 'hero_metric', '41款AI')} ${s(slots, 'hook_b', '照样狂跑！')}`.trim();
      const receipt = s(slots, 'proof_bar', '✓ 已读 · 4万源码实测');
      const logoA = slots?.logo_a || 'cross';
      const logoB = slots?.logo_b || slots?.logo || null;

      const qPx = scaleFont(bubbleA, { idealUnits: 7.5, maxPx: isPortrait ? 104 : 112, minPx: 68 });
      const aPx = scaleFont(bubbleB, { idealUnits: 8.0, maxPx: isPortrait ? 116 : 124, minPx: 72 });

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:26px;">
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:14px;max-width:${isPortrait ? '94%' : '82%'};">
            ${!isDouyin ? `<div data-cover-block="true" style="font-size:${minF + 2}px;color:var(--cc-muted);padding-left:18px;">${escapeHtml(senderA)}</div>` : ''}
            <div class="cc-card2" data-cover-block="true" style="border-radius:46px 46px 46px 10px;padding:34px 46px;display:flex;align-items:center;gap:22px;box-shadow:0 20px 48px rgba(0,0,0,0.28);">
              ${renderVisualAnchor(logoA, { baseDir, size: 78, color: 'var(--cc-danger)' })}
              <div class="cc-heavy" data-autofit="single" data-max-width="${isPortrait ? 780 : 1120}" style="font-size:${qPx}px;line-height:1.08;">${formatRichText(bubbleA)}</div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:14px;align-self:flex-end;max-width:${isPortrait ? '96%' : '86%'};">
            <div data-cover-block="true" data-autofit="single" data-max-width="${isPortrait ? 960 : 1200}" style="font-size:${minF + 2}px;color:var(--cc-hl);padding-right:18px;">${escapeHtml(senderB)}</div>
            <div class="cc-sticker" data-cover-block="true" style="border-radius:46px 46px 10px 46px;padding:40px 50px;display:flex;align-items:center;gap:22px;">
              ${logoB ? renderVisualAnchor(logoB, { baseDir, size: 86 }) : ''}
              <div class="cc-heavy-lg" ${isPortrait ? '' : `data-autofit="single" data-max-width="${formatSpec.width - 420}"`} style="font-size:${aPx}px;line-height:1.08;">${isPortrait ? formatRichText(bubbleB, { maxUnitsPerLine: 6.2 }) : formatRichText(bubbleB)}</div>
            </div>
          </div>

          ${!isDouyin ? `<div data-cover-block="true" style="display:flex;align-items:center;gap:14px;font-size:${minF + 2}px;color:var(--cc-success);"><span class="cc-dot-live"></span><span>${escapeHtml(receipt.replace(/^✓\s*/, ''))}</span></div>` : ''}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S12 · cli-receipt — 极客终端命令回执
  // =========================================================================
  {
    code: 'S12',
    slug: 'cli-receipt',
    zh: '极客终端命令回执',
    hook: 'Open-source GitHub repos, CLI/Agent tools, developer-native resonance',
    render({ slots, formatSpec, baseDir }) {
      const isPortrait = formatSpec.orientation === 'portrait';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', 'ORCA 开源 157K★');
      const cmdText = s(slots, 'hook_a', '关掉 IDE');
      const statusTag = s(slots, 'status_tag', '✕ 已退出');
      const outText = `${s(slots, 'hero_metric', '41款AI')} ${s(slots, 'hook_b', '照样跑！')}`.trim();
      const proofBar = s(slots, 'proof_bar', '✓ Rust 后台独立守护');
      const rightStat = s(slots, 'stat_b', '100% 存活');
      const logo = slots?.logo || slots?.icon || null;

      const cmdPx = scaleFont(cmdText, { idealUnits: 6.5, maxPx: isPortrait ? 108 : 114, minPx: 68 });
      const outPx = scaleFont(outText, { idealUnits: isPortrait ? 5.8 : 8.5, maxPx: isPortrait ? 136 : formatSpec.key === '4x3' ? 124 : 154, minPx: 82 });

      return {
        bodyHtml: `
        <div class="cc-safe">
          <div class="cc-card" data-cover-block="true" style="flex:1;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="padding:28px 42px;border-bottom:2px solid rgba(148,163,184,0.22);display:flex;align-items:center;justify-content:space-between;gap:20px;">
              <div style="display:flex;align-items:center;gap:18px;">
                <span style="width:28px;height:28px;border-radius:50%;background:#FF5F56;"></span>
                <span style="width:28px;height:28px;border-radius:50%;background:#FFBD2E;"></span>
                <span style="width:28px;height:28px;border-radius:50%;background:#27C93F;"></span>
                ${logo ? `<span style="margin-left:14px;">${renderVisualAnchor(logo, { baseDir, size: 54 })}</span>` : ''}
              </div>
              <div data-autofit="single" data-max-width="640" style="font-size:${minF + 2}px;color:var(--cc-hl);">${escapeHtml(badge)}</div>
            </div>

            <div style="padding:${isPortrait ? '36px 44px' : '28px 52px'};display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:22px;border-bottom:2px dashed rgba(148,163,184,0.24);">
              <div style="display:flex;align-items:center;gap:22px;">
                <span style="color:#38BDF8;font-size:${cmdPx}px;">$</span>
                <span class="cc-heavy" style="font-size:${cmdPx}px;line-height:1.06;">${formatRichText(cmdText)}</span>
              </div>
              <span style="background:#2A080E;color:#FF8592;border:3px solid var(--cc-danger);padding:10px 26px;border-radius:16px;font-size:${minF + 2}px;">${escapeHtml(statusTag)}</span>
            </div>

            <div style="flex:1;padding:32px 52px;display:flex;align-items:center;gap:26px;">
              <span style="color:var(--cc-success);font-size:${Math.round(outPx * 0.78)}px;">▶</span>
              <div class="cc-heavy-lg" ${isPortrait ? '' : `data-autofit="single" data-max-width="${formatSpec.width - 360}"`} style="font-size:${outPx}px;line-height:1.08;color:var(--cc-hl);">${isPortrait ? formatRichText(outText, { maxUnitsPerLine: 5.8 }) : formatRichText(outText)}</div>
            </div>

            <div style="background:var(--cc-sticker-bg);color:var(--cc-sticker-ink);padding:24px 46px;display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:${minF + 4}px;">
              <span data-autofit="single" data-max-width="680">${escapeHtml(proofBar)}</span>
              <span>${escapeHtml(rightStat)}</span>
            </div>
          </div>
        </div>`,
      };
    },
  },
];
