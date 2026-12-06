---
name: cover-craft
description: >-
  High-CTR multi-platform cover & thumbnail design system (12 structural skeletons x 67 curated visual skins = 804 programmable combinations) with automated safe-zone & mobile-legibility QA for YouTube (16:9), Bilibili (4:3/16:9), Xiaohongshu (3:4), Douyin (3:4), and X. Use whenever the user asks to design, generate, restyle, swap structure/skin, or audit a video cover, thumbnail, poster, or social card ("cover-craft", "design a thumbnail", "YouTube thumbnail", "Bilibili cover", "Xiaohongshu cover", "做封面", "视频封面", "小红书封面", "B站封面", "抖音封面", "换骨架", "换皮肤", "S06 + T11").
---

# Cover-Craft · High-CTR Multi-Platform Cover System

A decoupled **Structure × Skin** cover production engine built for **200px mobile feed legibility**.

- **Step 1 — Pick 1 Skeleton (`S01`–`S12`)**: Geometry & focal tension drive **~70%** of mobile scroll-stopping CTR.
- **Step 2 — Apply 1 Skin (`T01`–`T67`)**: Color, material, border & lighting drive **~30%** of channel identity and taste.
- **Step 3 — Auto-Adapt 4 Platforms**: Render `16:9`, `4:3`, `Xiaohongshu 3:4`, and `Douyin 3:4` with programmatic safe-zone + min-font QA.

> **Progressive Disclosure**: Do not load all references up front. Read only what the current request needs:
> - Geometry & content slots for all 12 skeletons → [`references/skeletons.md`](references/skeletons.md)
> - Color, material, border & prop tokens for all 67 skins → [`references/skins.md`](references/skins.md)
> - Exact platform dimensions, safe-zone rectangles & typography floors → [`references/safe-zones.md`](references/safe-zones.md)
> - Headless Chromium renderer + programmatic QA auditor → [`scripts/render.mjs`](scripts/render.mjs)
> - Mobile-first interactive comparison wall builder → [`scripts/build-compare.mjs`](scripts/build-compare.mjs)

---

## Quick Selection Guide

### 12 Structural Skeletons (`S01`–`S12`)

| Code | Slug | Chinese Name | Best Content Hook |
| :--- | :--- | :--- | :--- |
| **`S01`** | `split-card` | 左文右卡数据牌 | Series updates, A-vs-B comparison, consistent channel branding |
| **`S02`** | `bipolar-split` | 双极冲突分屏 | Dead vs Alive / Old vs New / OFF vs ON instant 0.1s contrast |
| **`S03`** | `center-diagram` | 单主角居中图解 | Architecture teardowns, system explainers, visual metaphors |
| **`S04`** | `titan-numeral` | 零卡片巨数压屏 | Hero number proof (`157K★`, `$0`, `10x`), zero-card IMAX punch |
| **`S05`** | `kinetic-bands` | 三段通栏大字报 | Short-form stop-scroll, bold hot takes, 5-meter billboard readability |
| **`S06`** | `ui-arrow` | 真实界面红箭批注 | Hands-on tests, shocking software discoveries, native YouTube realism |
| **`S07`** | `depth-cascade` | 对角三层景深叠卡 | Layered architecture evolution, Apple/Linear-grade Z-depth polish |
| **`S08`** | `benchmark-bars` | 实测双轨柱状对比 | Speed/cost/performance benchmarks (17% vs 100% knockout) |
| **`S09`** | `bento-grid` | 错位 2×2 苹果便当盒 | Apple Keynote aesthetic, 4 crisp parallel value props |
| **`S10`** | `spec-pillars` | 顶幕底三联指标柱 | Deep industry teardowns, flagship specs, 3 parallel proof pillars |
| **`S11`** | `chat-clash` | 双气泡对话问答 | Social Q&A psychology, pain-point question → reversal answer |
| **`S12`** | `cli-receipt` | 极客终端命令回执 | Open-source GitHub repos, CLI/Agent tools, developer-native resonance |

### Top Flagship Skins (Full 67-Skin Catalog in `references/skins.md`)

- **Dark High-Impact**: `T01` (`obsidian-gold`), `T03` (`acid-terminal`), `T06` (`aurora-prism`), `T08` (`hazard-yellow-black`), `T21` (`liquid-chrome-ice`), `T61` (`studio-charcoal-neon`)
- **Bright Feed-Breakers** *(pop out in dark feeds)*: `T02` (`swiss-editorial`), `T05` (`apple-porcelain`), `T11` (`anodized-aluminum`), `T13` (`chrome-yellow-ticket`), `T23` (`volt-split-flap`), `T47` (`italian-terrazzo`), `T57` (`ivory-klein-electric`), `T59` (`gallery-white-crimson`)
- **Editorial & Tactile Craft**: `T04` (`klein-blueprint`), `T07` (`british-racing-green`), `T09` (`warm-terracotta`), `T14` (`crimson-headline-frame`), `T18` (`kraft-classified`), `T24` (`bauhaus-mondrian`), `T36` (`salmon-financial-press`), `T49` (`swiss-concrete-clock`), `T53` (`ruby-gold-pcb`)

---

## Standard 5-Step Workflow

### 1. Distill the Visual Hook (Never Copy the Video Title)
Extract a punchy visual thesis from the user's topic, script, repo, or report into 4–5 ultra-short slots:
- **`badge`** (optional eyebrow): `2–5` words / `4–10` CJK chars (e.g., `开源 157K★` or `BENCHMARK`)
- **`hook_a`** (tension / action): `2–4` words / `3–6` CJK chars (e.g., `点了关闭` or `KILL THE IDE`)
- **`hook_b`** (twist / payoff): `2–4` words / `4–7` CJK chars (e.g., `41款AI照样跑！` or `STILL RUNS!`)
- **`hero_metric`** (proof number): `1` bold stat (e.g., `41款AI`, `157K★`, `0ms`, `10x`)
- **`proof_bar`** (bottom anchor, omitted on Douyin): `4–10` CJK chars (e.g., `Rust 独立守护`)

**Copy Discipline**:
- Total cover text MUST stay within **12–22 CJK characters** (Douyin **12–15**) or **4–8 English words**.
- Zero trailing periods (`。`/`.`), zero explanatory sentences, zero tiny footnotes.
- Use platform-safe wording (avoid violent/throttled verbs like "杀死/暴死"; prefer "淘汰/关窗照跑/非套壳/硬核实测").

### 2. Lock Skeleton + Skin Combo
- If the user specifies a combo (e.g., `"S06 + T11"`, `"use ui-arrow with apple-porcelain"`, `"换个皮肤成水磨石"`), read the exact specs in `references/skeletons.md` and `references/skins.md`.
- If the user does not specify one, recommend **2–3 contrasting combos** (e.g., 1 dark + 1 bright feed-breaker + 1 native UI/metaphor skeleton) or default to the highest-CTR skeleton for their content type.
- When fusing a skeleton with a different skin (e.g., `S06 + T11`), **preserve 100% of the skeleton's geometry, focal hierarchy, and platform layout** while replacing **100% of the background, surface material, borders, shadows, and palette** with the chosen skin's tokens.

### 3. Build 4 Platform HTML Templates
Read `references/safe-zones.md` before writing HTML/CSS. Generate standalone HTML files for the requested platforms (default: all 4):
1. `cover_16x9_1920x1080.html` — YouTube / Bilibili landscape / X (`BR 250×110px` strictly clear, min font `>= 52px`)
2. `cover_4x3_1440x1080.html` — Bilibili feed (`BR 260×110px` strictly clear, min font `>= 52px`)
3. `cover_3x4_xiaohongshu_1242x1660.html` — Xiaohongshu (`>= 84px` all-around margin, min font `>= 54px`)
4. `cover_3x4_douyin_1242x1660.html` — Douyin (`Top >= 158px` rec `174px`, `Bottom >= 218px` rec `240px`, drop footer bar, min font `>= 58px`)

**Typography & Optical Rules**:
- Load `Noto Sans SC` (`weight 900`) + `Archivo Black` (via Google Fonts or local `@font-face`), with crisp system bold fallbacks (`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Arial Black", sans-serif`).
- Always wait for `document.fonts.ready` before screenshotting.
- For full-width CJK `？` or `！` inside tight pills/badges, wrap in `<span style="display:inline-block;margin-right:-0.22em;">？</span>` to eliminate trailing right-side optical whitespace.
- Any software window, chart, or diagram inside a cover MUST use bold abstract geometric bars/icons — **NEVER** draw fake tiny UI labels, tiny code lines, or small `<text>` (`< 52px`) inside SVG mockups.

### 4. Render & Run Automated QA
Render all templates via the bundled zero-config script (auto-detects Playwright/Puppeteer + system Chrome/Chromium):

```bash
node scripts/render.mjs --input batch.json --out ./covers/s06_t11 --strict
```

`render.mjs` automatically captures exact pixel dimensions and audits every cover for:
- Bottom-right duration badge collision (`16:9` `250×110`, `4:3` `260×110`)
- Xiaohongshu 4-side margin violations (`< 84px`) and Douyin top/bottom UI occlusion (`T < 158px`, `B < 218px`)
- Minimum rendered font size across **both DOM text nodes and SVG `<text>` nodes** (`>= 52 / 54 / 58px`)

If `--strict` flags any violation, fix the HTML layout/font size and re-render until `0` violations remain.

### 5. Mandatory Visual Inspection & Compare Wall
- **Never deliver uninspected renders.** Open EVERY rendered PNG with your image-reading tool and check:
  1. Shrink-test mindset: Is the focal hook readable in **0.3 seconds** at 200px width?
  2. Zero font fallback glitches, clipped strokes, awkward line breaks, or tilted card corners leaking into safe zones.
  3. Clean visual contrast between text and textured/patterned backgrounds (e.g., fade terrazzo chips or grids behind text).
- When producing multiple variants (e.g., 3+ combos for A/B selection), generate an interactive mobile-thumbnail comparison wall:

```bash
node scripts/build-compare.mjs --dir ./covers --out ./covers_compare.html
```
