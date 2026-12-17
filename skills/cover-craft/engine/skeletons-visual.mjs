/**
 * Cover-Craft v2 · 4 New Visual-Anchor High-CTR Skeletons (S13–S16)
 *
 * Engineered to break "pure CSS box syndrome" by foregrounding real logos,
 * creator portrait cutouts, real UI screenshots with optical zoom loupes, and icon tier lists.
 */

import { escapeHtml, formatRichText, scaleFont } from './typography.mjs';
import { renderVisualAnchor, resolveImageSrc } from './icons.mjs';

function s(slots, key, fallback = '') {
  const val = slots?.[key];
  return val !== undefined && val !== null && String(val).trim() !== '' ? String(val).trim() : fallback;
}

export const VISUAL_SKELETONS = [
  // =========================================================================
  // S13 · vs-arena — 双雄图标对决 (Giant Brand/Model Logo Clash)
  // =========================================================================
  {
    code: 'S13',
    slug: 'vs-arena',
    zh: '双雄图标对决',
    hook: 'Head-to-head brand/AI/framework showdowns with giant logos & VS clash',
    render({ slots, skin, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '硬核实测对决');
      const hookA = s(slots, 'hook_a', '谁才是真神？');
      const hookB = s(slots, 'hook_b', '实测结果反转！');
      const logoA = slots?.logo_a || 'vscode';
      const logoB = slots?.logo_b || slots?.logo || 'cursor';
      const labelA = s(slots, 'label_a', '传统方案');
      const labelB = s(slots, 'label_b', s(slots, 'brand', '黑马新王'));
      const statA = s(slots, 'stat_a', '慢 3 倍');
      const statB = s(slots, 'stat_b', s(slots, 'hero_metric', '10x 碾压'));

      const titleText = isPortrait ? hookA : `${hookA} {${hookB}}`;
      const titlePx = scaleFont(titleText, {
        idealUnits: isPortrait ? 6.2 : 10.5,
        maxPx: isPortrait ? 132 : fmt === '4x3' ? 108 : 128,
        minPx: 72,
      });
      const iconSz = isPortrait ? 148 : fmt === '4x3' ? 142 : 168;

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;align-items:center;gap:${isPortrait ? '28px' : '22px'};">
          <div style="display:flex;flex-direction:column;align-items:center;gap:16px;width:100%;text-align:center;">
            ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
            <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${formatSpec.width - 200}" style="font-size:${titlePx}px;line-height:1.06;">${formatRichText(titleText)}</div>
          </div>

          <div style="width:100%;flex:1;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:${isPortrait ? '16px' : '32px'};">
            <div class="cc-card2" data-cover-block="true" style="height:100%;max-height:${isPortrait ? 610 : 560}px;padding:${isPortrait ? '36px 24px' : '38px 36px'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center;">
              <div style="width:${iconSz + 44}px;height:${iconSz + 44}px;border-radius:40px;background:rgba(148,163,184,0.14);display:flex;align-items:center;justify-content:center;">
                ${renderVisualAnchor(logoA, { baseDir, size: iconSz })}
              </div>
              <div class="cc-heavy" data-autofit="single" data-max-width="${isPortrait ? 410 : 560}" style="font-size:${minF + 18}px;line-height:1.06;">${escapeHtml(labelA)}</div>
              <div style="background:#2A080E;color:#FF8592;border:3px solid var(--cc-danger);padding:8px 26px;border-radius:16px;font-size:${minF + 2}px;">${escapeHtml(statA)}</div>
            </div>

            <div data-cover-block="true" style="width:${isPortrait ? 116 : 134}px;height:${isPortrait ? 116 : 134}px;border-radius:50%;background:var(--cc-sticker-bg);color:var(--cc-sticker-ink);border:6px solid var(--cc-ink);display:flex;align-items:center;justify-content:center;font-size:${minF + 16}px;font-weight:900;box-shadow:0 20px 44px rgba(0,0,0,0.45);z-index:6;margin:0 -18px;">VS</div>

            <div class="cc-card" data-cover-block="true" style="height:100%;max-height:${isPortrait ? 610 : 560}px;padding:${isPortrait ? '36px 24px' : '38px 36px'};border:5px solid var(--cc-hl);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center;position:relative;">
              <div style="width:${iconSz + 44}px;height:${iconSz + 44}px;border-radius:40px;background:rgba(255,214,0,0.14);display:flex;align-items:center;justify-content:center;">
                ${renderVisualAnchor(logoB, { baseDir, size: iconSz })}
              </div>
              <div class="cc-heavy" data-autofit="single" data-max-width="${isPortrait ? 410 : 560}" style="font-size:${minF + 18}px;line-height:1.06;">${escapeHtml(labelB)}</div>
              <div style="background:var(--cc-success);color:#041E13;padding:8px 28px;border-radius:16px;font-size:${minF + 4}px;">${escapeHtml(statB)}</div>
            </div>
          </div>

          ${isPortrait ? `
          <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="width:calc(100% - 24px);padding:22px 38px;text-align:center;transform:rotate(${skin.stickerRotate || -1.2}deg);">
            <div data-autofit="single" data-max-width="940" style="font-size:118px;line-height:1.06;">${formatRichText(hookB)}</div>
          </div>` : ''}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S14 · spotlight-portrait — 主角人像气场封 (Creator Cutout / IP Hero)
  // =========================================================================
  {
    code: 'S14',
    slug: 'spotlight-portrait',
    zh: '主角人像气场封',
    hook: 'Creator/founder/IP portrait cutout + giant kinetic shoulder headline',
    render({ slots, skin, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '深度实测 · 独家拆解');
      const hookA = s(slots, 'hook_a', '用了一整周');
      const hookB = s(slots, 'hook_b', '彻底回不去了！');
      const heroMetric = s(slots, 'hero_metric', '省 90%');
      const proofBar = s(slots, 'proof_bar', '一人公司真实工作流');
      const portraitRef = slots?.portrait || slots?.avatar || null;
      const portraitSrc = portraitRef && !portraitRef.startsWith('icon:') ? (() => {
        try { return resolveImageSrc(portraitRef, baseDir); } catch { return null; }
      })() : null;
      const portraitMode = slots?.portrait_style || 'frame'; // 'cutout' | 'frame'
      const rot = skin.stickerRotate ?? -1.5;

      const renderPortraitStage = (boxW, boxH) => {
        if (portraitSrc && portraitMode === 'cutout') {
          return `<div style="position:relative;width:${boxW}px;height:${boxH}px;display:flex;align-items:flex-end;justify-content:center;">
            <div data-cover-decor="true" style="position:absolute;width:${Math.round(boxW * 0.86)}px;height:${Math.round(boxW * 0.86)}px;bottom:24px;border-radius:50%;background:radial-gradient(circle,var(--cc-hl) 0%,transparent 70%);opacity:0.34;"></div>
            <img src="${escapeHtml(portraitSrc)}" alt="" data-cover-decor="true" style="max-width:100%;max-height:100%;object-fit:contain;object-position:bottom center;filter:drop-shadow(0 22px 44px rgba(0,0,0,0.52)) drop-shadow(0 0 4px var(--cc-hl));display:block;position:relative;z-index:2;"/>
          </div>`;
        }
        if (portraitSrc) {
          return `<div class="cc-card" data-cover-block="true" style="width:${boxW}px;height:${boxH}px;overflow:hidden;position:relative;border:6px solid var(--cc-hl);">
            <img src="${escapeHtml(portraitSrc)}" alt="" data-cover-decor="true" style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block;"/>
          </div>`;
        }
        // Stylized Creator / Founder Emblem fallback when no image file is supplied yet
        const fallbackIcon = slots?.logo || slots?.icon || 'creator';
        return `<div class="cc-card" data-cover-block="true" style="width:${boxW}px;height:${boxH}px;border:6px solid var(--cc-hl);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;position:relative;overflow:hidden;">
          <div data-cover-decor="true" style="position:absolute;width:${Math.round(boxW * 0.9)}px;height:${Math.round(boxW * 0.9)}px;border-radius:50%;background:radial-gradient(circle,var(--cc-hl) 0%,transparent 68%);opacity:0.22;"></div>
          ${renderVisualAnchor(fallbackIcon, { baseDir, size: Math.round(Math.min(boxW, boxH) * 0.52), color: 'var(--cc-hl)' })}
        </div>`;
      };

      if (!isPortrait) {
        const is43 = fmt === '4x3';
        const h1Px = scaleFont(hookA, { idealUnits: 5.5, maxPx: is43 ? 132 : 158, minPx: 84 });
        const h2Px = scaleFont(hookB, { idealUnits: 6.2, maxPx: is43 ? 116 : 138, minPx: 76 });
        const pW = is43 ? 450 : 560;
        const pH = is43 ? 640 : 720;

        return {
          bodyHtml: `
          <div class="cc-safe" style="flex-direction:row;align-items:center;justify-content:space-between;gap:42px;">
            <div style="flex:1.18;display:flex;flex-direction:column;align-items:flex-start;gap:28px;min-width:0;z-index:6;">
              ${badge ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${is43 ? 760 : 1040}" style="font-size:${h1Px}px;line-height:1.05;">${formatRichText(hookA)}</div>
              <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="padding:20px 42px;transform:rotate(${rot}deg);">
                <div data-autofit="single" data-max-width="${is43 ? 720 : 980}" style="font-size:${h2Px}px;line-height:1.06;">${formatRichText(hookB)}</div>
              </div>
              ${proofBar ? `<div class="cc-footer-pill" data-cover-block="true"><span class="cc-dot-live"></span>${escapeHtml(proofBar)}</div>` : ''}
            </div>
            <div style="position:relative;display:flex;align-items:center;justify-content:center;">
              ${renderPortraitStage(pW, pH)}
              ${heroMetric ? `<div class="cc-card2 cc-heavy cc-num" data-cover-block="true" style="position:absolute;top:24px;left:-36px;z-index:8;padding:16px 32px;border:4px solid var(--cc-hl);font-size:${minF + 26}px;box-shadow:0 18px 40px rgba(0,0,0,0.42);transform:rotate(-4deg);">${escapeHtml(heroMetric)}</div>` : ''}
            </div>
          </div>`,
        };
      }

      // Portrait (xhs / douyin / wechat)
      const h1Px = scaleFont(hookA, { idealUnits: 5.8, maxPx: 148, minPx: 86 });
      const h2Px = scaleFont(hookB, { idealUnits: 6.2, maxPx: 124, minPx: 76 });
      const stageH = isDouyin ? 610 : 680;

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;align-items:center;gap:22px;">
          <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px;width:100%;z-index:6;">
            ${badge && !isDouyin ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
            <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="1010" style="font-size:${h1Px}px;line-height:1.05;">${formatRichText(hookA)}</div>
            <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="padding:18px 40px;transform:rotate(${rot}deg);">
              <div data-autofit="single" data-max-width="920" style="font-size:${h2Px}px;line-height:1.08;">${formatRichText(hookB)}</div>
            </div>
          </div>
          <div style="position:relative;display:flex;align-items:center;justify-content:center;width:100%;">
            ${renderPortraitStage(640, stageH)}
            ${heroMetric ? `<div class="cc-card2 cc-heavy cc-num" data-cover-block="true" style="position:absolute;bottom:26px;right:48px;z-index:8;padding:18px 36px;border:5px solid var(--cc-hl);font-size:${minF + 32}px;box-shadow:0 20px 44px rgba(0,0,0,0.45);transform:rotate(2deg);">${escapeHtml(heroMetric)}</div>` : ''}
          </div>
          ${!isDouyin && proofBar ? `<div class="cc-footer-pill" data-cover-block="true" style="width:100%;">${escapeHtml(proofBar)}</div>` : ''}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S15 · browser-zoom — 真机截图放大镜 (Real Screenshot + Magnifier Loupe)
  // =========================================================================
  {
    code: 'S15',
    slug: 'browser-zoom',
    zh: '真机截图放大镜',
    hook: 'Real product/web screenshot + illuminated optical zoom loupe callout',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '真机实测抓包');
      const hookA = s(slots, 'hook_a', '放大看这个细节');
      const hookB = s(slots, 'hook_b', '性能直接翻倍！');
      const heroMetric = s(slots, 'hero_metric', '0.2ms');
      const loupeSub = s(slots, 'loupe_label', s(slots, 'status_tag', '关键指标'));
      const screenshotSrc = slots?.screenshot ? resolveImageSrc(slots.screenshot, baseDir) : null;
      const zoomFocus = slots?.zoom_focus || null; // optional { x: 70, y: 35, scale: 2.2 }
      const logo = slots?.logo || slots?.icon || null;

      const screenContent = screenshotSrc
        ? `<img src="${escapeHtml(screenshotSrc)}" alt="" data-cover-decor="true" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;"/>`
        : `<div data-cover-decor="true" style="width:100%;height:100%;padding:34px 40px;background:linear-gradient(160deg,#0F172A 0%,#090D16 100%);display:flex;flex-direction:column;justify-content:space-between;gap:22px;">
            <div style="display:flex;gap:20px;height:48%;">
              <div style="flex:1.3;border-radius:20px;background:rgba(56,189,248,0.12);border:2px solid rgba(56,189,248,0.35);padding:24px;display:flex;align-items:flex-end;gap:16px;">
                <div style="flex:1;height:36%;background:#334155;border-radius:8px;"></div>
                <div style="flex:1;height:54%;background:#475569;border-radius:8px;"></div>
                <div style="flex:1;height:94%;background:var(--cc-success);border-radius:8px;"></div>
                <div style="flex:1;height:100%;background:var(--cc-hl);border-radius:8px;"></div>
              </div>
              <div style="flex:0.9;border-radius:20px;background:rgba(255,255,255,0.05);padding:24px;display:flex;flex-direction:column;justify-content:center;gap:18px;">
                <div style="height:24px;width:75%;border-radius:12px;background:var(--cc-hl);"></div>
                <div style="height:20px;width:92%;border-radius:10px;background:#475569;"></div>
                <div style="height:20px;width:60%;border-radius:10px;background:#334155;"></div>
              </div>
            </div>
            <div style="height:40%;border-radius:20px;background:rgba(16,245,160,0.08);border:2px solid rgba(16,245,160,0.28);padding:24px;display:flex;align-items:center;gap:24px;">
              <div style="width:72px;height:72px;border-radius:18px;background:var(--cc-success);opacity:0.85;"></div>
              <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
                <div style="height:24px;width:68%;border-radius:12px;background:#F8FAFC;"></div>
                <div style="height:20px;width:44%;border-radius:10px;background:var(--cc-success);"></div>
              </div>
            </div>
          </div>`;

      const loupeSize = isPortrait ? 356 : fmt === '4x3' ? 336 : 374;
      const loupeChordW = Math.round(loupeSize * 0.62);
      const loupeInner = screenshotSrc && zoomFocus
        ? `<div style="width:100%;height:100%;overflow:hidden;border-radius:50%;position:relative;">
            <img src="${escapeHtml(screenshotSrc)}" alt="" data-cover-decor="true" style="width:100%;height:100%;object-fit:cover;transform:scale(${Number(zoomFocus.scale) || 2.1});transform-origin:${Number(zoomFocus.x) || 50}% ${Number(zoomFocus.y) || 40}%;"/>
          </div>`
        : `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px 24px 36px;gap:6px;">
            ${logo ? renderVisualAnchor(logo, { baseDir, size: 68 }) : ''}
            <div class="cc-heavy-lg cc-num" data-autofit="single" data-max-width="${loupeChordW + 28}" style="font-size:${scaleFont(heroMetric, { idealUnits: 4.2, maxPx: 104, minPx: minF + 8 })}px;line-height:1;color:var(--cc-hl);">${formatRichText(heroMetric)}</div>
            <div data-autofit="single" data-max-width="${loupeChordW}" style="font-size:${minF}px;">${escapeHtml(loupeSub)}</div>
          </div>`;

      const titlePx = scaleFont(hookA, { idealUnits: 6.5, maxPx: isPortrait ? 132 : fmt === '4x3' ? 114 : 136, minPx: 76 });
      const payPx = scaleFont(hookB, { idealUnits: 7.0, maxPx: isPortrait ? 116 : fmt === '4x3' ? 104 : 118, minPx: 70 });

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:22px;">
          <div style="display:flex;flex-direction:${isPortrait ? 'column' : 'row'};align-items:${isPortrait ? 'flex-start' : 'center'};justify-content:space-between;gap:16px;">
            ${badge && isPortrait && !isDouyin ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
            <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${isPortrait ? 1010 : formatSpec.width - 560}" style="font-size:${titlePx}px;line-height:1.05;">${formatRichText(hookA)}</div>
            ${badge && !isPortrait ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
          </div>

          <div style="flex:1;position:relative;display:flex;align-items:center;">
            <div style="width:${isPortrait ? '100%' : '84%'};height:100%;max-height:${isPortrait ? 720 : 570}px;border-radius:30px;overflow:hidden;border:4px solid rgba(255,255,255,0.28);box-shadow:0 28px 64px rgba(0,0,0,0.45);display:flex;flex-direction:column;background:#111622;">
              <div data-cover-decor="true" style="height:64px;background:#1A2130;display:flex;align-items:center;padding:0 26px;gap:14px;border-bottom:2px solid rgba(255,255,255,0.08);">
                <span style="width:24px;height:24px;border-radius:50%;background:#FF5F56;"></span>
                <span style="width:24px;height:24px;border-radius:50%;background:#FFBD2E;"></span>
                <span style="width:24px;height:24px;border-radius:50%;background:#27C93F;"></span>
                <div style="margin-left:28px;width:300px;height:22px;border-radius:99px;background:#0D121B;"></div>
              </div>
              <div style="flex:1;overflow:hidden;">${screenContent}</div>
            </div>

            <div class="cc-card" data-cover-block="true" style="position:absolute;right:${isPortrait ? '16px' : '12px'};${isPortrait ? 'bottom:14px;' : 'top:50%;transform:translateY(-50%);'}width:${loupeSize}px;height:${loupeSize}px;border-radius:50%;border:10px solid var(--cc-hl);box-shadow:0 28px 70px rgba(0,0,0,0.62),0 0 0 8px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;z-index:7;overflow:hidden;">
              ${loupeInner}
            </div>
          </div>

          <div class="cc-sticker cc-heavy" data-cover-block="true" style="padding:20px 42px;align-self:${isPortrait ? 'stretch' : 'flex-start'};text-align:${isPortrait ? 'center' : 'left'};">
            <div data-autofit="single" data-max-width="${isPortrait ? 940 : formatSpec.width - 360}" style="font-size:${payPx}px;line-height:1.06;">${formatRichText(hookB)}</div>
          </div>
        </div>`,
      };
    },
  },

  // =========================================================================
  // S16 · tier-podium — 封神榜阶梯金字塔 (S / A / B Icon Tier List)
  // =========================================================================
  {
    code: 'S16',
    slug: 'tier-podium',
    zh: '封神榜阶梯评级',
    hook: 'High-CTR S/A/B tier rankings with real brand icons & dark-horse callout',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const isDouyin = fmt === 'douyin';
      const minF = formatSpec.minFont;

      const badge = s(slots, 'badge', '2026 深度实测榜单');
      const titleText = isPortrait
        ? `${s(slots, 'hook_a', '实测大洗牌')}`
        : `${s(slots, 'hook_a', '实测大洗牌')} {${s(slots, 'hook_b', '新王登基！')}}`;
      const hookB = s(slots, 'hook_b', '黑马直接封神！');

      const defaultTiers = [
        {
          rank: 'S',
          bg: '#FF2A3B',
          ink: '#FFFFFF',
          items: slots?.tier_s || [
            { icon: slots?.logo || 'claude', label: s(slots, 'brand', '黑马新王') },
          ],
          tag: s(slots, 'hero_metric', '断层第一'),
        },
        {
          rank: 'A',
          bg: '#FF9500',
          ink: '#0B0D12',
          items: slots?.tier_a || [
            { icon: slots?.logo_a || 'openai', label: s(slots, 'label_a', '老牌旗舰') },
            { icon: 'gemini', label: '全能选手' },
          ],
          tag: '',
        },
        {
          rank: 'B',
          bg: '#475569',
          ink: '#FFFFFF',
          items: slots?.tier_b || [
            { icon: 'vscode', label: '传统工具' },
          ],
          tag: '',
        },
      ];

      const titlePx = scaleFont(titleText, { idealUnits: isPortrait ? 6.5 : 10.5, maxPx: isPortrait ? 132 : fmt === '4x3' ? 108 : 128, minPx: 74 });

      const rowsHtml = defaultTiers.map((tier, idx) => {
        const chips = (Array.isArray(tier.items) ? tier.items : []).slice(0, isPortrait ? 2 : 3).map((it) => {
          const item = typeof it === 'string' ? { icon: it, label: it.toUpperCase() } : it;
          return `<div style="display:inline-flex;align-items:center;gap:16px;background:var(--cc-card2-bg);color:var(--cc-card2-ink);border:2.5px solid rgba(148,163,184,0.28);border-radius:20px;padding:14px 26px;">
            ${item.icon ? renderVisualAnchor(item.icon, { baseDir, size: isPortrait ? 64 : 70 }) : ''}
            <span style="font-size:${minF + 4}px;white-space:nowrap;">${escapeHtml(item.label || '')}</span>
          </div>`;
        }).join('');

        return `<div class="cc-card" data-cover-block="true" style="flex:1;overflow:hidden;display:flex;align-items:stretch;border:${idx === 0 ? '4.5px solid var(--cc-hl)' : 'var(--cc-card-border)'};">
          <div style="width:${isPortrait ? 144 : 172}px;background:${tier.bg};color:${tier.ink};display:flex;align-items:center;justify-content:center;font-size:${isPortrait ? 100 : 112}px;font-weight:900;flex-shrink:0;">${escapeHtml(tier.rank)}</div>
          <div style="flex:1;padding:16px 26px;display:flex;align-items:center;justify-content:space-between;gap:18px;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:18px;flex-wrap:nowrap;">${chips}</div>
            ${tier.tag && !isPortrait ? `<span class="cc-sticker" style="padding:10px 26px;font-size:${minF + 2}px;white-space:nowrap;">★ ${escapeHtml(tier.tag)}</span>` : ''}
          </div>
        </div>`;
      }).join('');

      const showTopBadge = Boolean(badge && !isDouyin && !isPortrait);
      const titleMaxW = isPortrait ? 1020 : showTopBadge ? formatSpec.width - 660 : formatSpec.width - 200;

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:22px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:24px;">
            <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${titleMaxW}" style="font-size:${titlePx}px;line-height:1.05;">${formatRichText(titleText)}</div>
            ${showTopBadge ? `<div class="cc-badge" data-cover-block="true">${formatRichText(badge)}</div>` : ''}
          </div>
          <div style="flex:1;display:flex;flex-direction:column;gap:20px;">${rowsHtml}</div>
          ${isPortrait ? `<div class="cc-sticker cc-heavy" data-cover-block="true" style="padding:20px 36px;text-align:center;"><div data-autofit="single" data-max-width="940" style="font-size:112px;line-height:1.06;">${formatRichText(hookB)}</div></div>` : ''}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S17 · icon-crisis — 巨物图腾冲击封 (Fireship / MKBHD 0–4 Word Minimalist Totem)
  // =========================================================================
  {
    code: 'S17',
    slug: 'icon-crisis',
    zh: '巨物图腾冲击封',
    hook: 'YouTube/Fireship 0–4 word minimalist totem (<=3 visual chunks, extreme 120px legibility)',
    render({ slots, skin, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const minF = formatSpec.minFont;

      const logo = slots?.logo || slots?.logo_a || slots?.icon || 'vscode';
      const state = s(slots, 'totem_state', 'crisis').toLowerCase(); // 'crisis' | 'crown' | 'bolt'
      const stamp = s(slots, 'status_tag', s(slots, 'hero_metric', state === 'crown' ? '封神 #1' : '淘汰？'));
      const punch = slots?.zero_text ? '' : s(slots, 'hook_b', s(slots, 'hook_a', '别再用了！'));
      const rot = skin.stickerRotate ?? -2.2;

      const auraCol = state === 'crown' ? '#FFB800' : state === 'bolt' ? 'var(--cc-success)' : 'var(--cc-danger)';
      const boxSz = isPortrait ? 450 : fmt === '4x3' ? 400 : 440;
      const iconSz = Math.round(boxSz * 0.56);

      const slashSvg = state === 'crisis'
        ? `<svg data-cover-decor="true" viewBox="0 0 ${boxSz} ${boxSz}" style="position:absolute;inset:0;pointer-events:none;">
            <line x1="${boxSz * 0.16}" y1="${boxSz * 0.84}" x2="${boxSz * 0.84}" y2="${boxSz * 0.16}" stroke="#FF2A3B" stroke-width="22" stroke-linecap="round" opacity="0.92"/>
          </svg>`
        : '';

      const stampStyle = state === 'crisis'
        ? 'background:#FF2438;color:#FFFFFF;border:5px solid #FFFFFF;'
        : 'background:var(--cc-sticker-bg);color:var(--cc-sticker-ink);border:5px solid var(--cc-ink);';

      const totemStage = `
        <div style="position:relative;width:${boxSz}px;height:${boxSz}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;">
          <div data-cover-decor="true" style="position:absolute;inset:-26px;border-radius:50%;background:radial-gradient(circle,${auraCol} 0%,transparent 68%);opacity:0.32;"></div>
          <div class="cc-card" data-cover-block="true" style="width:100%;height:100%;border-radius:88px;border:6px solid ${auraCol};display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;">
            ${renderVisualAnchor(logo, { baseDir, size: iconSz })}
            ${slashSvg}
          </div>
          ${stamp ? `<div class="cc-heavy" data-cover-block="true" style="position:absolute;top:-16px;right:-24px;z-index:8;${stampStyle}padding:14px 34px;border-radius:24px;font-size:${minF + 18}px;box-shadow:0 20px 44px rgba(0,0,0,0.48);transform:rotate(6deg);white-space:nowrap;">${escapeHtml(stamp)}</div>` : ''}
        </div>`;

      if (!isPortrait) {
        const is43 = fmt === '4x3';
        const punchMaxW = is43 ? 720 : 1120;
        const punchPx = scaleFont(punch, { idealUnits: 5.0, maxPx: is43 ? 156 : 192, minPx: 92 });

        return {
          bodyHtml: `
          <div class="cc-safe" style="flex-direction:row;align-items:center;justify-content:center;gap:${is43 ? 52 : 76}px;">
            ${totemStage}
            ${punch ? `
            <div style="display:flex;flex-direction:column;align-items:flex-start;gap:24px;min-width:0;">
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${punchMaxW}" style="font-size:${punchPx}px;line-height:1.03;letter-spacing:-0.03em;">${formatRichText(punch)}</div>
            </div>` : ''}
          </div>`,
        };
      }

      // Portrait (xhs / douyin / wechat): Monumental Center Totem + 1 Giant Punchline Slab
      const punchPx = scaleFont(punch, { idealUnits: 5.5, maxPx: 162, minPx: 94 });
      return {
        bodyHtml: `
        <div class="cc-safe" style="align-items:center;justify-content:center;gap:64px;text-align:center;">
          ${totemStage}
          ${punch ? `
          <div class="cc-sticker cc-heavy" data-cover-block="true" data-safe-clamp="true" style="padding:26px 48px;transform:rotate(${rot}deg);max-width:980px;">
            <div data-autofit="single" data-max-width="880" style="font-size:${punchPx}px;line-height:1.06;">${formatRichText(punch)}</div>
          </div>` : ''}
        </div>`,
      };
    },
  },

  // =========================================================================
  // S18 · cliff-curve — 断崖曲线反差封 (100x Magnitude Cliff Crash / Rocket Spike)
  // =========================================================================
  {
    code: 'S18',
    slug: 'cliff-curve',
    zh: '断崖曲线反差封',
    hook: 'Pre-attentive 100x cliff drop or rocket spike chart (4GB -> 12MB, $200 -> $0)',
    render({ slots, formatSpec, baseDir }) {
      const fmt = formatSpec.key;
      const isPortrait = formatSpec.orientation === 'portrait';
      const minF = formatSpec.minFont;

      const rawMetric = s(slots, 'hero_metric', '12MB');
      const rawHook = s(slots, 'hook_b', s(slots, 'hook_a', '内存暴降 99%！'));
      const explicitDir = s(slots, 'curve_dir', '').toLowerCase();
      const isSpike = explicitDir === 'spike' || (!explicitDir && /[+xX倍涨飙升★]/.test(rawMetric + rawHook) && !/[降省减跌砍0$]/.test(rawMetric + rawHook));

      const statA = s(slots, 'stat_a', isSpike ? '传统 1x' : '之前 4GB');
      const statB = s(slots, 'stat_b', rawMetric);
      const logo = slots?.logo || slots?.icon || null;

      const lineColor = isSpike ? '#10F5A0' : '#FF2E4C';
      const areaId = isSpike ? 'spikeGrad' : 'crashGrad';
      const pathD = isSpike
        ? 'M 40 392 L 450 388 C 525 388, 555 360, 595 235 L 665 92 L 960 86'
        : 'M 40 124 L 450 128 C 525 128, 555 155, 595 265 L 665 402 L 960 406';
      const areaD = `${pathD} L 960 470 L 40 470 Z`;

      const titlePx = scaleFont(rawHook, { idealUnits: 6.5, maxPx: isPortrait ? 132 : fmt === '4x3' ? 116 : 138, minPx: 78 });
      const endStatPx = scaleFont(statB, { idealUnits: 4.5, maxPx: isPortrait ? 132 : 144, minPx: 84 });

      return {
        bodyHtml: `
        <div class="cc-safe" style="justify-content:space-between;gap:24px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:22px;">
            <div style="display:flex;align-items:center;gap:22px;min-width:0;">
              ${logo ? renderVisualAnchor(logo, { baseDir, size: isPortrait ? 84 : 92 }) : ''}
              <div class="cc-heavy-lg" data-cover-block="true" data-autofit="single" data-max-width="${isPortrait ? 900 : formatSpec.width - 320}" style="font-size:${titlePx}px;line-height:1.05;">${formatRichText(rawHook)}</div>
            </div>
          </div>

          <div class="cc-card" data-cover-block="true" style="flex:1;position:relative;overflow:hidden;background:linear-gradient(170deg,#121723 0%,#080B11 100%);color:#FFFFFF;border:4px solid rgba(255,255,255,0.18);">
            <div data-cover-decor="true" style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,0.05) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,0.05) 1.5px,transparent 1.5px);background-size:88px 88px;"></div>

            <svg data-cover-decor="true" viewBox="0 0 1000 480" preserveAspectRatio="none" style="position:absolute;inset:28px 24px 20px 24px;width:calc(100% - 48px);height:calc(100% - 48px);">
              <defs>
                <linearGradient id="${areaId}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${lineColor}" stop-opacity="0.34"/>
                  <stop offset="100%" stop-color="${lineColor}" stop-opacity="0.02"/>
                </linearGradient>
              </defs>
              <path d="${areaD}" fill="url(#${areaId})"/>
              <path d="${pathD}" fill="none" stroke="${lineColor}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
            </svg>

            <div data-cover-block="true" style="position:absolute;left:54px;${isSpike ? 'bottom:148px;' : 'top:48px;'}background:#1E2638;color:#E2E8F0;border:3px solid #64748B;padding:12px 30px;border-radius:20px;font-size:${minF + 8}px;z-index:5;box-shadow:0 14px 30px rgba(0,0,0,0.4);">${escapeHtml(statA)}</div>

            <div class="cc-sticker cc-heavy cc-num" data-cover-block="true" style="position:absolute;right:54px;${isSpike ? 'top:54px;' : 'bottom:118px;'}padding:20px 44px;z-index:6;font-size:${endStatPx}px;line-height:1;">
              ${escapeHtml(statB)}
            </div>
          </div>
        </div>`,
      };
    },
  },
];
