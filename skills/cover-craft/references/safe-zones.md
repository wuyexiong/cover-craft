# Platform Safe Zones, Typography Floors & QA Guardrails

Every cover rendered with `cover-craft` MUST satisfy these exact pixel dimensions, safe-zone exclusions, and mobile-legibility thresholds. The bundled `scripts/render.mjs` enforces these rules automatically during rendering.

---

## 1. Four Standard Output Formats

| Format Key | Target Platforms | Resolution | Safe-Zone Exclusion | Headline Range | Absolute Min Font Size |
| :--- | :--- | :---: | :--- | :---: | :---: |
| **`16x9`** | YouTube, Bilibili landscape, X / Twitter, WeChat Channels landscape | `1920 × 1080` | **Bottom-Right `250 × 110px`** strictly empty (duration timestamp) | `156px – 208px` | **`>= 52px`** |
| **`4x3`** | Bilibili mobile/desktop feed | `1440 × 1080` | **Bottom-Right `260 × 110px`** strictly empty; bottom module left-aligned (`width <= 1030px`) or bottom padding `>= 124px` | `144px – 184px` | **`>= 52px`** |
| **`xhs`** | Xiaohongshu (小红书) 3:4 feed | `1242 × 1660` | **All 4 sides `>= 84px`** (`90px+` recommended for decorative borders / rotated cards); bottom anchor pill allowed inside safe box | `150px – 184px` | **`>= 54px`** |
| **`douyin`** | Douyin (抖音) profile grid, search & feed | `1242 × 1660` | **Top `>= 158px`** (rec `174px`) AND **Bottom `>= 218px`** (rec `236–244px`) strictly empty; left/right `>= 84px`; remove bottom footer strip | `156px – 192px` | **`>= 58px`** |

> **Why these exact numbers?**
> - YouTube & Bilibili place opaque duration badges in the bottom-right corner (`~240×95px` scaled to 1080p).
> - Xiaohongshu crops slightly in multi-column masonry grids and rounds corners aggressively.
> - Douyin overlays top status/search bars (`~158px`) and bottom caption/like metadata (`~218px`) in both profile grids and feed cards.

---

## 2. The "Zero Small Text" Law

On a mobile feed, a cover is often rendered at **180px–240px wide** (~10%–14% of its native resolution).
- At `1/8` scale, `52px` text shrinks to `6.5px` — the bare physical limit of instant glance legibility.
- **Hard Rule**: ZERO visible text anywhere on the canvas — including pills, eyebrow tags, corner badges, status bars, chart labels, and **SVG `<text>`** — may fall below `52px` (`16:9` / `4:3`), `54px` (`Xiaohongshu`), or `58px` (`Douyin`).
- **Mockup Discipline**: When drawing software UIs, terminals, chat bubbles, or diagrams (`S03`, `S06`, `S07`, `S12`), represent secondary content (sidebars, file trees, code blocks) with **bold abstract colored bars/shapes**, never tiny readable fake text.

---

## 3. Rotation & Optical Geometry Gotchas

1. **Rotated Cards Leak Past Margins**:
   - A card rotated by `±1.6°` to `±3°` on a `1242px`-wide portrait canvas pushes two corners outward by `~16–28px`.
   - Always inset rotated cards to `left/right: 96px` (or verify transformed `getBoundingClientRect()` stays inside `[84, 1158]`).
2. **CJK Full-Width Punctuation Optical Balance**:
   - Full-width `？` and `！` include roughly `0.22em` of empty advance width on the right side. Inside tight colored badges/stickers, this makes the text look shifted left.
   - Fix with an optical trim span:
     ```html
     <span class="qmark" style="display:inline-block;margin-right:-0.22em;">？</span>
     ```
3. **Decorative Frame Borders vs Content Bounds**:
   - Full-bleed decorative edge frames (e.g., `T14` Crimson Frame, `T28` Checkered Flag, `T54` Stained Glass) may live near canvas edges as purely decorative background art (`data-cover-decor="true"`), **provided** they never obscure the `16:9`/`4:3` duration corner cleanly and ALL semantic content cards/text stay strictly inside the safe zone.
   - Mark pure background/frame SVGs or ambient overlays with `data-cover-decor="true"` so the automated safe-zone auditor tests semantic content & text boxes accurately without false positives on full-bleed background gradients.
4. **High-Contrast Text Protection on Busy Skins**:
   - On speckled/patterned skins (`T47` Terrazzo, `T45` Metro Map, `T12` Risograph), fade or clear background chips/lines directly behind headline glyphs (`opacity <= 0.22` or explicit bounding-box exclusion).

---

## 4. Automated QA Audit Criteria (`scripts/render.mjs`)

For every rendered cover, `render.mjs` runs an in-page DOM + SVG inspection before saving the PNG:

1. **Font Readiness**: Awaits `document.fonts.ready` and verifies zero broken `<img>` elements.
2. **Minimum Computed Font Size**: Walks every visible element holding non-empty text (both HTML nodes and SVG `<text>` / `<tspan>`) and multiplies `getComputedStyle(el).fontSize` by any CSS/SVG visual scale factor. Fails if `< floor` (`52` / `54` / `58`).
3. **Safe-Zone Collision Check**: Measures transformed `getBoundingClientRect()` of all semantic elements (text containers, badges, cards, non-decor foreground blocks — skipping elements marked `data-cover-decor="true"`):
   - **`16x9`**: Fails if any semantic box intersects `[1670..1920, 970..1080]`.
   - **`4x3`**: Fails if any semantic box intersects `[1180..1440, 970..1080]`.
   - **`xhs`**: Fails if any semantic text/card box has `left < 80`, `right > 1162`, `top < 80`, or `bottom > 1580` (with strict target `>= 84px`).
   - **`douyin`**: Fails if any semantic text/card box has `top < 158`, `bottom > 1442` (`1660 - 218`), `left < 80`, or `right > 1162`.
4. **Overflow / Clipping Check**: Fails if any text element extends outside the viewport (`< 0` or `> width`/`height`).
