# Platform Safe Zones, Typography Floors & QA Guardrails

Every cover rendered with `cover-craft` MUST satisfy these exact pixel dimensions, safe-zone exclusions, and mobile-legibility thresholds. The bundled `scripts/render.mjs` enforces these rules automatically during rendering.

---

## 1. Five Supported Output Formats

| Format Key | Target Platforms | Resolution | Safe-Zone Exclusion | Headline Range | Absolute Min Font Size |
| :--- | :--- | :---: | :--- | :---: | :---: |
| **`16x9`** | YouTube, Bilibili landscape, X / Twitter, WeChat Channels landscape | `1920 × 1080` | **Bottom-Right `250 × 110px`** strictly empty (duration timestamp) | `136px – 208px` | **`>= 52px`** |
| **`4x3`** | Bilibili mobile/desktop feed | `1440 × 1080` | **Bottom-Right `260 × 110px`** strictly empty; bottom module left-aligned (`width <= 1120px`) or bottom padding `>= 126px` | `124px – 184px` | **`>= 52px`** |
| **`xhs`** | Xiaohongshu (小红书) 3:4 feed | `1242 × 1660` | **All 4 sides `>= 84px`** (`100px+` recommended for rotated cards); bottom anchor pill allowed inside safe box | `132px – 184px` | **`>= 54px`** |
| **`douyin`** | Douyin (抖音) profile grid, search & feed | `1242 × 1660` | **Top `>= 158px`** (rec `206px`) AND **Bottom `>= 218px`** (rec `252px`) strictly empty; left/right `>= 84px`; remove bottom footer strip | `136px – 192px` | **`>= 58px`** |
| **`wechat`** *(opt-in)* | WeChat Channels (微信视频号) 6:7 portrait feed | `1080 × 1260` | **Top `>= 76px`, Bottom `>= 92px`, Left/Right `>= 68px`** | `120px – 168px` | **`>= 52px`** |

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

## 4. 9-Point Forensic QA Audit Criteria (`scripts/render.mjs`)

For every rendered cover, `render.mjs` runs an in-page DOM + SVG inspection (via Playwright, Puppeteer, or zero-dependency Native Chrome CDP) before saving the PNG:

1. **Font & Asset Readiness**: Settles fonts, verifies zero broken `<img>` elements (`naturalWidth === 0`), and executes `[data-autofit]` + `[data-safe-clamp]` runtime layout guards.
2. **Minimum Computed Font Size**: Walks every visible DOM text node and SVG `<text>` node, multiplying computed `fontSize` by cumulative CSS/SVG matrix scale. Fails if `< floor` (`52` / `54` / `58px`).
3. **Safe-Zone Collision & Viewport Clipping**: Measures transformed `getBoundingClientRect()` of all visible text ranges, SVG text, and `[data-cover-block="true"]` blocks (skipping `data-cover-decor="true"`):
   - **`16x9`**: Fails if intersecting `[1670..1920, 970..1080]`.
   - **`4x3`**: Fails if intersecting `[1180..1440, 970..1080]`.
   - **`xhs`**: Fails if `left < 80`, `right > 1162`, `top < 80`, or `bottom > 1580`.
   - **`douyin`**: Fails if `top < 158`, `bottom > 1442` (`1660 - 218`), `left < 80`, or `right > 1162`.
   - **`wechat`**: Fails if `top < 76`, `bottom > 1168`, `left < 68`, or `right > 1012`.
4. **Container Text Overflow (`text_overflow`)**: Detects text clipped inside `overflow: hidden` / `clip` cards or badges (accounting for trailing full-width punctuation optical trim).
5. **Pairwise Text Collision (`text_overlap`)**: Detects accidental overlapping bounding boxes (>18% intersection) between distinct visible text nodes outside intentional Z-depth cascade layers.
6. **WCAG Luminance Contrast (`low_contrast`)**: Computes foreground-vs-surface contrast ratio across solid fills, CSS gradient stops, and protective text shadows, flagging low-contrast combinations (`< 2.45:1` display / `< 2.95:1` badges).
7. **Copy Budget & Platform-Safe Wording (`copy_budget_exceeded` / `sensitive_word`)**: Audits total CJK/word density and flags feed-throttled violent trigger words (`杀死`, `暴死`, `血洗`, etc.).
8. **Offline Typography Mode Telemetry (`fontMode`)**: Reports whether native 900 heavy glyphs or offline optical stroke reinforcement (`local-synth-900`) rendered the canvas.
9. **First-Principles Title × Cover Complementarity (`title_parrot`)**: Audits CJK 2-gram & word overlap against `videoTitle`, warning at `>= 52%` overlap and failing `--strict` at `>= 78%` verbatim parroting so the cover and title maintain an open curiosity loop (`>= 65%` Title Synergy target).
