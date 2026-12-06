<div align="center">

# 🎨 Cover-Craft

**Programmable High-CTR Video Cover & Thumbnail Agent Skill**
**12 Structural Skeletons × 67 Visual Skins = 804 Combinations · 4-Platform Safe-Zone QA**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent_Skill-Claude_%7C_Antigravity_%7C_Codex_%7C_Cursor-10F5A0)](#installation)
[![Combos](https://img.shields.io/badge/Combinations-12_Skeletons_%C3%97_67_Skins_%3D_804-FF5C1A)](#12-high-ctr-skeletons-s01s12)

**English** | [**简体中文 (中文创作者指南)**](README_ZH.md)

</div>

---

AI image generators fail at social media covers in three predictable ways: **garbled typography** (especially CJK + numbers), **unreadable tiny text** once shrunk to a 200px mobile feed, and **clipped titles** hidden behind YouTube/Bilibili duration badges or Douyin UI overlays.

**Cover-Craft** replaces prompt roulette with a deterministic, HTML/CSS + Headless Chromium design system packaged as a portable **Agent Skill**:

1. **Pick 1 Skeleton (`S01`–`S12`)** — Layout geometry & visual tension drive **~70%** of mobile scroll-stopping CTR.
2. **Apply 1 Skin (`T01`–`T67`)** — Material, palette, border & lighting drive **~30%** of channel taste and recognition.
3. **Auto-Adapt 4 Platforms + Automated QA** — One prompt renders `16:9` (YouTube/X/Bilibili), `4:3` (Bilibili feed), `3:4` Xiaohongshu, and `3:4` Douyin, then programmatically audits every DOM text node & SVG `<text>` against safe-zone exclusions and mobile font-size floors (`>= 52px / 54px / 58px`).

---

## 12 High-CTR Skeletons (`S01`–`S12`)

![Cover-Craft 12 High-CTR Skeletons](assets/showcase/showcase_12_skeletons.jpg)

| Code | Slug | Best Content Hook |
| :--- | :--- | :--- |
| **`S01`** | `split-card` | Classic text + hero data card — consistent channel series & product reviews |
| **`S02`** | `bipolar-split` | 50/50 polarity split (OFF vs ON / Dead vs Alive) — instant 0.1s contrast |
| **`S03`** | `center-diagram` | Single centered visual metaphor — system architecture & tech explainers |
| **`S04`** | `titan-numeral` | Zero-card 360–510px hero numeral + tilted slash — ultimate mobile survivor |
| **`S05`** | `kinetic-bands` | 3 edge-to-edge high-voltage billboard bands — 5-meter stop-scroll readability |
| **`S06`** | `ui-arrow` | Tilted real-UI window + hand-drawn red circle & arrow — YouTube realism king |
| **`S07`** | `depth-cascade` | 3-layer Z-depth diagonal cards — Apple / Linear layered architecture story |
| **`S08`** | `benchmark-bars` | Live 2-track benchmark bars (17% cut vs 100% glowing) — performance knockout |
| **`S09`** | `bento-grid` | Interlocked 2×2 Apple Keynote Bento Grid — 4 crisp parallel value props |
| **`S10`** | `spec-pillars` | Inverted-T dark hero banner × 3 bright proof pillars — deep teardowns |
| **`S11`** | `chat-clash` | Staggered Q&A chat bubbles — native social reflex for pain-point reversals |
| **`S12`** | `cli-receipt` | Luminous full-frame CLI terminal (`$ cmd` → `▶ result`) — developer resonance |

Full architectural rules & content slots: [`skills/cover-craft/references/skeletons.md`](skills/cover-craft/references/skeletons.md)

---

## Mix & Match Magic: Same Skeleton × Any Skin

Keep the exact layout that converts, then swap the visual craft to match your channel identity or beat dark-feed fatigue:

![Same Skeleton S06 across 4 Different Skins](assets/showcase/showcase_fusion_magic.jpg)

---

## One Prompt → 4-Platform Safe Zones (Automated QA)

Every render runs an in-page DOM + SVG `<text>` inspection (`scripts/render.mjs --strict`) checking exact pixel boundaries and minimum font floors:

![4-Platform Auto-Adapted Safe Zones](assets/showcase/showcase_4_platforms.jpg)

| Format | Platforms | Resolution | Safe-Zone Guardrail | Min Font Floor |
| :--- | :--- | :---: | :--- | :---: |
| **`16x9`** | YouTube, Bilibili landscape, X | `1920 × 1080` | Bottom-Right `250 × 110px` clear | `>= 52px` |
| **`4x3`** | Bilibili feed | `1440 × 1080` | Bottom-Right `260 × 110px` clear | `>= 52px` |
| **`xhs`** | Xiaohongshu (小红书) | `1242 × 1660` | All 4 sides `>= 84px` safe margin | `>= 54px` |
| **`douyin`** | Douyin (抖音) | `1242 × 1660` | Top `>= 158px` & Bottom `>= 218px` clear | `>= 58px` |

Full safe-zone & typography spec: [`skills/cover-craft/references/safe-zones.md`](skills/cover-craft/references/safe-zones.md)

---

## 67 Curated Visual Skins (`T01`–`T67`)

Pick any skin by code (`T11`) or slug (`anodized-aluminum`) and combine it with any skeleton (`S01`–`S12`):

![67 Curated Visual Skins Index](assets/showcase/showcase_67_skins.jpg)

Complete hex palettes, materials, borders & shadow tokens for all 67 skins: [`skills/cover-craft/references/skins.md`](skills/cover-craft/references/skins.md)

---

## Installation

### Option 1: Universal Skills CLI (Recommended)

```bash
npx skills add wuyexiong/cover-craft
```

### Option 2: Manual Install for Any Coding Agent

Clone the repo and copy (or symlink) `skills/cover-craft` into your agent's skills directory:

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

## How to Use (Prompt Examples)

Once installed, simply talk to your AI agent naturally in English or Chinese — reference any Skeleton + Skin combo directly:

```text
Use cover-craft (S06 + T11 anodized-aluminum) to create 4-platform covers
for my video about migrating from Docker to a single Rust binary (10x faster boot).
```

```text
用 cover-craft，选骨架 S06（真实界面红箭批注）配皮肤 T05（苹果白瓷），
帮我针对这份评测报告出 4 张全平台封面，并生成手机缩略图对比墙。
```

```text
Keep the S02 bipolar-split layout, and generate 3 skin variations:
T11 (anodized-aluminum), T02 (swiss-editorial), and T47 (italian-terrazzo).
```

---

## Standalone Local Renderer & Compare Wall CLI

The skill ships with zero-config ESM Node scripts (auto-detects `playwright`, `puppeteer`, or `puppeteer-core` + your local Chrome/Chromium — zero hardcoded paths).

### Quick Demo (Renders 4 Verified PNGs + Mobile Compare Wall)

```bash
# Install lightweight puppeteer-core (uses your existing Chrome/Brave/Edge)
npm install

# Render the included S06 + T11 demo across all 4 platforms with strict QA auditing
npm run demo

# Generate the mobile-thumbnail-first comparison wall (default 236px feed width)
npm run compare
# Open tmp/demo-out/covers_compare.html in your browser!
```

*(Prefer bundled Chromium instead of system Chrome? Run `npm install -D playwright && npx playwright install chromium`.)*

### CLI Reference

```bash
# Render a batch manifest with strict safe-zone & min-font enforcement
node skills/cover-craft/scripts/render.mjs \
  --input skills/cover-craft/examples/demo-batch.json \
  --out ./my-covers \
  --strict

# Render a single HTML cover
node skills/cover-craft/scripts/render.mjs \
  --input ./cover_16x9_1920x1080.html \
  --out ./cover_16x9.png \
  --format 16x9 \
  --strict

# Build an interactive mobile-thumbnail comparison wall (with safe-zone overlay toggle)
node skills/cover-craft/scripts/build-compare.mjs \
  --dir ./my-covers \
  --out ./my-covers/covers_compare.html
```

---

## Repository Structure

```text
cover-craft/
├── README.md                              # English documentation
├── README_ZH.md                           # Chinese documentation (中文文档)
├── LICENSE                                # MIT License
├── package.json                           # Demo & compare wall npm scripts
├── assets/
│   └── showcase/                          # 4 lightweight visual boards (< 1.4 MB total)
│       ├── showcase_12_skeletons.jpg
│       ├── showcase_fusion_magic.jpg
│       ├── showcase_4_platforms.jpg
│       └── showcase_67_skins.jpg
└── skills/
    └── cover-craft/                       # Installable Agent Skill package
        ├── SKILL.md                       # Concise core instructions (progressive disclosure)
        ├── references/
        │   ├── skeletons.md               # 12 structural skeletons (S01–S12)
        │   ├── skins.md                   # 67 visual skins (T01–T67)
        │   └── safe-zones.md              # 4-platform safe zones & Zero Small Text rules
        ├── scripts/
        │   ├── render.mjs                 # Portable Headless Chromium renderer + QA auditor
        │   └── build-compare.mjs          # Mobile-first interactive compare wall generator
        └── examples/
            ├── demo-batch.json            # Runnable 4-platform demo manifest
            └── s06-t11/                   # 4 standalone S06 + T11 HTML templates
```

---

## License

MIT © Cover-Craft Contributors. Free for personal, indie-creator, and commercial channels.
