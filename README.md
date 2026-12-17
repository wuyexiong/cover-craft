<div align="center">

# 🎨 Cover-Craft v2

**First-Principles High-CTR Video Cover & Packaging Engine + Agent Skill**
**18 Structural Skeletons × 67 Visual Skins = 1,206 Combinations · 3-Angle Psychological Triad · 9-Point QA**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent_Skill-Claude_%7C_Antigravity_%7C_Codex_%7C_Cursor-10F5A0)](#installation)
[![Combos](https://img.shields.io/badge/Combinations-18_Skeletons_%C3%97_67_Skins_%3D_1,206-FF5C1A)](#18-high-ctr-skeletons-s01s18)

**English** | [**简体中文 (中文创作者指南)**](README_ZH.md)

</div>

---

AI image generators fail at social media covers in three predictable ways: **garbled typography** (especially CJK + numbers), **unreadable tiny text** once shrunk to a 200px mobile feed, and **clipped titles** hidden behind YouTube/Bilibili duration badges or Douyin UI overlays. Meanwhile, having an LLM hand-write 4 separate HTML files from scratch on every prompt is slow and prone to rotation leaks, Google Fonts network hangs, or "pure CSS box" fatigue.

**Cover-Craft v2** pairs a deterministic **JSON-to-HTML Parametric Token Engine** with a **Zero-Dependency Headless Chrome CDP Renderer** and **8-Point Forensic QA**, packaged as a portable **Agent Skill**:

1. **Pick 1 Skeleton (`S01`–`S16`)** — Layout geometry & real visual anchors (34+ built-in vector brand/action icons, real UI screenshot zoom loupes, creator portrait cutouts, and S/A/B tier boards) drive **~70%** of mobile scroll-stopping CTR.
2. **Apply 1 Skin (`T01`–`T67`)** — All 67 skins are codified as contrast-verified CSS/SVG material tokens, driving **~30%** of channel taste and identity with instant, zero-drift restyling.
3. **Compile, Render & 8-Point QA in <2s** — One command outputs `16:9` (YouTube/X/Bilibili), `4:3` (Bilibili feed), `3:4` Xiaohongshu, and `3:4` Douyin (plus opt-in `6:7` WeChat Channels), auditing every cover for min font size, safe zones, text overflow, text collision, WCAG contrast, and copy density.

---

## 18 High-CTR Skeletons (`S01`–`S18`)

### Classic Structural Skeletons (`S01`–`S12`)
![Cover-Craft 12 Classic High-CTR Skeletons](assets/showcase/showcase_12_skeletons.jpg)

### New in v2: Visual-Anchor Skeletons (`S13`–`S16`)
![Cover-Craft v2 Visual-Anchor Skeletons](assets/showcase/showcase_v2_visual_anchors.jpg)

| Code | Slug | Best Content Hook |
| :--- | :--- | :--- |
| **`S01`** | `split-card` | Classic text + hero data card — consistent channel series & product reviews |
| **`S02`** | `bipolar-split` | 50/50 polarity split (OFF vs ON / Dead vs Alive) — instant 0.1s contrast |
| **`S03`** | `center-diagram` | Single centered visual metaphor — system architecture & tech explainers |
| **`S04`** | `titan-numeral` | Zero-card monumental hero numeral + tilted slash — ultimate mobile survivor |
| **`S05`** | `kinetic-bands` | 3 edge-to-edge high-voltage billboard bands — 5-meter stop-scroll readability |
| **`S06`** | `ui-arrow` | Tilted UI window (supports real `screenshot`) + hand-drawn red circle & arrow |
| **`S07`** | `depth-cascade` | 3-layer Z-depth diagonal cards — Apple / Linear layered architecture story |
| **`S08`** | `benchmark-bars` | Live 2-track benchmark bars (18% cut vs 100% glowing) — performance knockout |
| **`S09`** | `bento-grid` | Interlocked 2×2 Apple Keynote Bento Grid — 4 crisp parallel value props |
| **`S10`** | `spec-pillars` | Inverted-T dark hero banner × 3 proof pillars — deep teardowns |
| **`S11`** | `chat-clash` | Staggered Q&A chat bubbles — native social reflex for pain-point reversals |
| **`S12`** | `cli-receipt` | Luminous full-frame CLI terminal (`$ cmd` → `▶ result`) — developer resonance |
| **`S13`** | `vs-arena` | Giant Brand/AI Logo Clash (`logo_a` vs `logo_b`) + explosive center `VS` emblem |
| **`S14`** | `spotlight-portrait` | Creator Portrait / Cutout (`portrait` with rim-light halo) + kinetic headline |
| **`S15`** | `browser-zoom` | Real UI `screenshot` + illuminated circular optical Magnifier Loupe spotlight |
| **`S16`** | `tier-podium` | Viral `S / A / B` tier board with real brand icon chips & breakout winner stamp |
| **`S17`** | `icon-crisis` | **YouTube/Fireship 0–4 word minimalist**: 1 monumental slashed/crowned totem + 1 stamp (`<= 3` chunks) |
| **`S18`** | `cliff-curve` | **100x Magnitude pre-attentive chart**: steep cliff drop (`4.2GB → 12MB`) or vertical rocket spike |

Full first-principles playbook, architectural rules & declarative JSON slots:
- First Principles & 3-Angle Packaging Triad: [`skills/cover-craft/references/first-principles.md`](skills/cover-craft/references/first-principles.md)
- Skeletons catalog: [`skills/cover-craft/references/skeletons.md`](skills/cover-craft/references/skeletons.md)
- Declarative `spec.json` & 34+ built-in icons: [`skills/cover-craft/references/spec-schema.md`](skills/cover-craft/references/spec-schema.md)

---

## Mix & Match Magic: Same Skeleton × Any Skin (`18 × 67 = 1,206`)

Keep the exact layout that converts, then swap the skin code in JSON/CLI to match your channel identity or beat dark-feed fatigue:

![Same Skeleton S06 across 4 Different Skins](assets/showcase/showcase_fusion_magic.jpg)

---

## Multi-Platform Auto-Reflow + 8-Point Forensic QA

Every render runs an in-page DOM + SVG inspection (`scripts/render.mjs --strict`) checking exact pixel safe zones, min font floors, text overflow, text-on-text collisions, WCAG contrast ratios, and offline 900-weight optical typography synthesis:

![4-Platform Auto-Adapted Safe Zones](assets/showcase/showcase_4_platforms.jpg)

| Format | Platforms | Resolution | Safe-Zone Guardrail | Min Font Floor |
| :--- | :--- | :---: | :--- | :---: |
| **`16x9`** | YouTube, Bilibili landscape, X | `1920 × 1080` | Bottom-Right `250 × 110px` clear | `>= 52px` |
| **`4x3`** | Bilibili feed | `1440 × 1080` | Bottom-Right `260 × 110px` clear | `>= 52px` |
| **`xhs`** | Xiaohongshu (小红书) | `1242 × 1660` | All 4 sides `>= 84px` safe margin | `>= 54px` |
| **`douyin`** | Douyin (抖音) | `1242 × 1660` | Top `>= 158px` & Bottom `>= 218px` clear | `>= 58px` |
| **`wechat`** *(opt-in)* | WeChat Channels (视频号 6:7) | `1080 × 1260` | Top `>= 76px`, Bottom `>= 92px`, L/R `>= 68px` | `>= 52px` |

Full safe-zone & 8-point QA spec: [`skills/cover-craft/references/safe-zones.md`](skills/cover-craft/references/safe-zones.md)

---

## 67 Curated Visual Skins (`T01`–`T67`)

Pick any skin by code (`T11`) or slug (`anodized-aluminum`) and combine it with any skeleton (`S01`–`S16`):

![67 Curated Visual Skins Index](assets/showcase/showcase_67_skins.jpg)

Complete palettes, materials, borders & shadow tokens: [`skills/cover-craft/references/skins.md`](skills/cover-craft/references/skins.md)

---

## Installation

### Option 1: Universal Skills CLI (Recommended)

```bash
npx skills add wuyexiong/cover-craft
```

### Option 2: Manual Install for Any Coding Agent

```bash
git clone https://github.com/wuyexiong/cover-craft.git
```

| Agent | Global Skill Path | Project-Local Path |
| :--- | :--- | :--- |
| **Antigravity** | `~/.gemini/antigravity/skills/cover-craft` | `.agents/skills/cover-craft` |
| **Claude Code** | `~/.claude/skills/cover-craft` | `.claude/skills/cover-craft` |
| **Codex CLI** | `~/.codex/skills/cover-craft` | `.agents/skills/cover-craft` |
| **Cursor** | `~/.cursor/skills/cover-craft` | `.cursor/skills/cover-craft` |

---

## Quickstart & Unified CLI (Zero `npm install` Needed!)

With Node.js `>= 22` and system Chrome / Edge / Brave / Chromium installed, Cover-Craft drives Chrome directly via **zero-dependency Native CDP over WebSocket** (while also auto-detecting `playwright` or `puppeteer-core` if installed):

```bash
# Run the 4-variant (16-cover) v2 showcase with strict 8-point QA + Real Platform Feed Simulator
npm run demo
# Open tmp/demo-v2/covers_compare.html in your browser!
```

### One-Liner Multi-Skin Matrix Generation

```bash
node skills/cover-craft/scripts/cli.mjs generate \
  --skeleton S13 \
  --skin T05,T11,T61 \
  --badge "BENCHMARK CLASH" \
  --hook-a "WHO WINS?" \
  --hook-b "10X FASTER!" \
  --logo-a vscode \
  --logo-b claude \
  --out ./my-covers \
  --strict \
  --compare

# Inspect all 16 skeletons, 67 skins (--mood bright|dark|editorial|tactile), and 34+ built-in vector icons
node skills/cover-craft/scripts/cli.mjs catalog
```

---

## Repository Structure

```text
cover-craft/
├── README.md                              # English documentation
├── README_ZH.md                           # Chinese documentation (中文文档)
├── LICENSE                                # MIT License
├── package.json                           # cover-craft CLI bin & demo scripts
├── assets/
│   └── showcase/                          # 5 lightweight visual showcase boards
│       ├── showcase_12_skeletons.jpg
│       ├── showcase_v2_visual_anchors.jpg
│       ├── showcase_fusion_magic.jpg
│       ├── showcase_4_platforms.jpg
│       └── showcase_67_skins.jpg
└── skills/
    └── cover-craft/                       # Installable Agent Skill package
        ├── SKILL.md                       # Concise v2 workflow (JSON-first + custom HTML escape hatch)
        ├── engine/                        # Zero-dep parametric cover compiler core
        │   ├── skins.mjs                  # 67 skins tokens, surface contrast & procedural textures
        │   ├── skeletons.mjs              # Unified S01–S16 registry & document compiler
        │   ├── skeletons-classic.mjs      # S01–S12 multi-platform layout renderers
        │   ├── skeletons-visual.mjs       # S13–S16 visual-anchor layout renderers
        │   ├── icons.mjs                  # 34+ offline vector icons & data-URI asset resolver
        │   ├── typography.mjs             # Offline 900-weight synthesis, CJK phrase wrap & auto-fit
        │   └── formats.mjs                # 5-platform safe-zone specs & shared CSS primitives
        ├── references/
        │   ├── spec-schema.md             # Declarative spec.json & visual slots reference
        │   ├── skeletons.md               # 16 structural skeletons (S01–S16)
        │   ├── skins.md                   # 67 visual skins (T01–T67)
        │   └── safe-zones.md              # Safe zones & 8-point forensic QA spec
        ├── scripts/
        │   ├── cli.mjs                    # Unified CLI (generate | compile | render | compare | catalog)
        │   ├── compile.mjs                # JSON / CLI -> multi-platform HTML compiler
        │   ├── render.mjs                 # Playwright / Puppeteer / Zero-Dep Native Chrome CDP + QA v2
        │   └── build-compare.mjs          # Mobile compare wall + Real Platform Feed Simulator
        └── examples/
            ├── demo-spec.json             # Declarative v2 multi-variant showcase spec
            ├── demo-batch.json            # Legacy v1 HTML batch manifest (backward-compatible)
            └── s06-t11/                   # 4 standalone S06 + T11 HTML templates
```

---

## License

MIT © Cover-Craft Contributors. Free for personal, indie-creator, and commercial channels.
