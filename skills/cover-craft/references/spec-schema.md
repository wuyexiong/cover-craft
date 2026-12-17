# Declarative Cover Spec & Visual Anchor Schema (`spec.json`)

Cover-Craft v2 compiles declarative JSON specs into standalone multi-platform HTML templates (`16x9`, `4x3`, `xhs`, `douyin`, optional `wechat`) and renders 8-point QA-verified PNGs in one command:

```bash
node scripts/cli.mjs generate --spec spec.json --out ./covers --strict --compare
```

---

## 1. Three Ways to Specify Covers

### A. Single Combo (Outputs 4 PNGs directly into `--out`)
```json
{
  "skeleton": "S06",
  "skin": "T11",
  "slots": {
    "badge": "开源 157K★",
    "hook_a": "点了{关闭}",
    "hook_b": "41款AI照样狂跑！",
    "hero_metric": "41款AI",
    "proof_bar": "Rust 后台独立守护",
    "logo": "rust"
  }
}
```

### B. Matrix Fan-Out (`skeletons × skins` A/B Testing)
```json
{
  "skeletons": ["S06", "S13"],
  "skins": ["T11", "T05", "T61"],
  "formats": ["16x9", "4x3", "xhs", "douyin"],
  "videoTitle": "深度拆解 4 万行源码：为什么关掉 IDE 窗口，后台 41 款 AI 还能继续狂跑？",
  "slots": {
    "badge": "开源 157K★",
    "hook_a": "点了{关闭}",
    "hook_b": "41款AI照样狂跑！",
    "hero_metric": "41款AI",
    "proof_bar": "Rust 后台独立守护",
    "logo": "rust",
    "logo_a": "vscode",
    "logo_b": "claude"
  }
}
```

### C. First-Principles 3-Angle Packaging Triad (`variants[]` + `videoTitle` + `angle`)
Each entry in `variants[]` inherits top-level `slots` and tags a distinct psychological angle (`"loss"` | `"magnitude"` | `"paradox"` | `"authority"`), while `videoTitle` triggers the **Title × Cover Complementarity Audit (`title_parrot`)**:
```json
{
  "videoTitle": "深度拆解 4 万行 Rust 源码：为什么这套独立 AI 守护架构能彻底摆脱重型 IDE 依赖？",
  "variants": [
    {
      "id": "angle1_loss",
      "angle": "loss",
      "skeleton": "S17",
      "skin": "T61",
      "slots": {
        "logo": "vscode",
        "totem_state": "crisis",
        "status_tag": "淘汰？",
        "hook_b": "别再硬扛！"
      }
    },
    {
      "id": "angle2_magnitude",
      "angle": "magnitude",
      "skeleton": "S18",
      "skin": "T05",
      "slots": {
        "logo": "rust",
        "curve_dir": "crash",
        "hook_b": "内存{暴降 99%！}",
        "stat_a": "之前 4.2GB",
        "hero_metric": "12MB"
      }
    },
    {
      "id": "angle3_paradox",
      "angle": "paradox",
      "skeleton": "S13",
      "skin": "T02",
      "slots": {
        "hook_a": "谁才是真神？",
        "hook_b": "实测结果反转！",
        "logo_a": "vscode",
        "label_a": "传统插件",
        "stat_a": "关窗即断",
        "logo_b": "claude",
        "label_b": "独立 Agent",
        "stat_b": "10x 碾压"
      }
    }
  ]
}
```

---

## 2. Universal Content Slots & Inline Highlight DSL

Wrap any key phrase in `{...}` (e.g., `"点了{关闭}"`) to render it automatically in the skin's contrast-safe highlight color (`--cc-hl`). Trailing full-width `？` and `！` are automatically optically trimmed (`margin-right: -0.22em`).

| Slot Key | Purpose | Recommended Copy Budget |
| :--- | :--- | :--- |
| `badge` | Top eyebrow credibility pill (`开源 157K★`, `真机实测`) | `4–9` CJK chars / `2–4` words |
| `hook_a` | Line 1 setup, tension, or question (`点了{关闭}`, `谁才是真神？`) | `3–7` CJK chars / `2–4` words |
| `hook_b` | Line 2 twist or payoff (`41款AI照样狂跑！`, `内存直降 90%！`) | `4–8` CJK chars / `2–4` words |
| `hero_metric` | Primary proof number (`41款AI`, `157K★`, `0.2ms`, `10x`) | `1` bold stat token |
| `proof_bar` | Mechanism / bottom takeaway (`Rust 后台独立守护`) | `4–9` CJK chars |
| `brand` | Card header or winner product name (`ORCA 实测`, `Claude Code`) | `2–8` chars |
| `status_tag` | Compact status stamp (`非套壳`, `全线存活`, `✕ 已退出`) | `2–5` chars |
| `overrides` | Optional per-platform overrides: `{ "douyin": { "hook_b": "..." } }` | Object keyed by format |

---

## 3. Real Visual Anchor Slots (Logos, Screenshots & Creator Portraits)

Any visual slot accepts **built-in vector icon slugs**, **local PNG/JPG/WebP/SVG paths** (auto-embedded as standalone data URIs), **`https://` URLs**, or **`text:XX` monograms**:

- **`logo` / `icon`**: Primary brand/topic emblem (`"rust"`, `"claude"`, `"openai"`, `"github"`, `"./logo.svg"`). Supported across `S01`, `S03`–`S10`, `S12`, `S14`–`S16`.
- **`logo_a`, `logo_b`** (+ `label_a`, `label_b`, `stat_a`, `stat_b`): Rival A vs Winner B icons & labels for `S02`, `S03`, `S08`, `S11`, `S13`, `S16`.
- **`screenshot`** (+ optional `zoom_focus: { x, y, scale }`): Real UI or benchmark capture image for `S06` (`ui-arrow`) and `S15` (`browser-zoom`).
- **`portrait`** (+ `portrait_style: "cutout" | "frame"`): Creator transparent cutout PNG (rendered with rim-light halo) or framed portrait photo for `S14` (`spotlight-portrait`).
- **`tier_s`, `tier_a`, `tier_b`**: Arrays of `{ "icon": "claude", "label": "Claude" }` items for `S16` (`tier-podium`).

### Built-in Offline Vector Icon Slugs (`cover-craft catalog --icons`)
- **AI & Cloud**: `openai` (`chatgpt`), `claude` (`claude-code`), `anthropic`, `gemini`, `deepseek`, `cloudflare`
- **Dev & OS**: `github`, `cursor`, `vscode`, `apple`, `rust`, `python`, `typescript`, `javascript`, `react`, `vue`, `docker`, `linux`, `terminal` (`cli`), `chrome`
- **Social Platforms**: `youtube`, `bilibili`, `x`
- **High-CTR Metaphors**: `bolt`, `fire`, `crown`, `trophy`, `rocket`, `sparkles`, `cpu`, `shield`, `lock`, `warning`, `check`, `cross`, `star`, `creator`
