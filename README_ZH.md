<div align="center">

# 🎨 Cover-Craft

**可编程高点击率全平台视频封面 Agent Skill**
**12 大高点击率构图骨架 × 67 套精选材质皮肤 = 804 种可组合封面 · 4 平台安全区自动质检**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent_Skill-Claude_%7C_Antigravity_%7C_Codex_%7C_Cursor-10F5A0)](#安装方式)
[![组合数](https://img.shields.io/badge/可编程组合-12_骨架_%C3%97_67_皮肤_%3D_804-FF5C1A)](#12-大高点击率封面骨架s01s12)

[**English**](README.md) | **简体中文**

</div>

---

做自媒体视频封面，用传统 AI 生图（Midjourney / 图像模型）最容易踩三个致命坑：**中文字崩坏乱码**、**在手机 200px 信息流缩略图里字太小看不清**、以及**标题被 B站/YouTube 右下角时长角标或抖音上下 UI 挡死**。

**Cover-Craft** 把经过大量实测验证的高点击率封面方法论，封装成了一套基于 **HTML/CSS + Headless Chromium** 的确定性 **Agent Skill**：

1. **第一步：先选构图骨架（`S01`–`S12`）** —— 在手机 200px 缩略图信息流中，**构图骨架决定 ~70% 的首眼停滑点击率**。
2. **第二步：再套材质皮肤（`T01`–`T67`）** —— 配色、材质、边框与光影决定 **~30% 的频道辨识度与审美高级感**。
3. **第三步：一键输出 4 平台安全区 + 自动质检** —— 一次出齐 **16:9 横屏（YouTube/B站/X）**、**4:3（B站信息流）**、**小红书 3:4**、**抖音 3:4**，并由脚本自动扫描所有 DOM 文字与 SVG `<text>`，严守「零小字铁律（`>= 52 / 54 / 58px`）」与平台避让红线。

---

## 12 大高点击率封面骨架（`S01`–`S12`）

![Cover-Craft 12 大高点击率骨架全览](assets/showcase/showcase_12_skeletons.jpg)

| 编号 | 英文 Slug | 骨架名称 | 最适配的内容钩子 |
| :--- | :--- | :--- | :--- |
| **`S01`** | `split-card` | 左文右卡数据牌 | 栏目系列化更新、产品横评、稳定频道品牌识别 |
| **`S02`** | `bipolar-split` | 双极冲突分屏 | 关/开、死/活、旧 vs 新，0.1 秒无需读字的直觉反差 |
| **`S03`** | `center-diagram` | 单主角居中图解 | 底层原理拆解、系统架构大片、硬核科普频道 |
| **`S04`** | `titan-numeral` | 零卡片巨数压屏 | 超级数字背书（`157K★` / `降价90%`），抗小图之王 |
| **`S05`** | `kinetic-bands` | 三段通栏大字报 | 零图标满幅荧光色带，5 米外可读，短视频暴力停滑 |
| **`S06`** | `ui-arrow` | 真实界面红箭批注 | 硬核实测、软件神细节、YouTube 百万爆款原生真实感 |
| **`S07`** | `depth-cascade` | 对角三层景深叠卡 | Z 轴前中后三层演进，Apple / Linear 级现代架构质感 |
| **`S08`** | `benchmark-bars` | 实测双轨柱状对比 | 性能跑分、成本效率碾压（17% 掐断 vs 100% 满载） |
| **`S09`** | `bento-grid` | 错位 2×2 苹果便当盒 | Apple Keynote 级现代美学，四维卖点清晰并列 |
| **`S10`** | `spec-pillars` | 顶幕底三联指标柱 | 倒 T 型商业研报、大厂规格发布、三大硬核数据背书 |
| **`S11`** | `chat-clash` | 双气泡对话问答 | 原生社交问答心理反射，痛点直问反转，小红书/抖音高点击 |
| **`S12`** | `cli-receipt` | 极客终端命令回执 | GitHub 开源、AI Agent/CLI 工具，开发者一眼共振 |

完整几何比例、文案槽位与 4 平台适配规则见：[`skills/cover-craft/references/skeletons.md`](skills/cover-craft/references/skeletons.md)

---

## 结构 × 皮肤自由融合（12 × 67 = 804 种组合）

锁定一个高转化骨架（例如 `S06 真实界面红箭批注`），只需换一套皮肤编号，就能瞬间适配不同频道调性或反杀暗色信息流：

![同一骨架 S06 套用 4 种完全不同材质皮肤的效果对比](assets/showcase/showcase_fusion_magic.jpg)

---

## 一句话出齐 4 平台安全区（程序化自动质检）

每次出图自动通过 `scripts/render.mjs --strict` 校验避让红线与全场最小渲染字号：

![4 平台自动适配安全区与红绿虚线质检红线示意](assets/showcase/showcase_4_platforms.jpg)

| 规格代号 | 适配平台 | 分辨率 | 强制安全区红线 | 全场最小字号底线 |
| :--- | :--- | :---: | :--- | :---: |
| **`16x9`** | YouTube / B站横屏 / X / 视频号横屏 | `1920 × 1080` | 右下角 `250 × 110px` 绝对留空（避让时长角标） | `>= 52px` |
| **`4x3`** | B站信息流 | `1440 × 1080` | 右下角 `260 × 110px` 绝对留空 | `>= 52px` |
| **`xhs`** | 小红书 3:4 信息流 | `1242 × 1660` | 四周安全边距 `>= 84px` | `>= 54px` |
| **`douyin`** | 抖音主页网格 / 搜索页 / 精选 | `1242 × 1660` | 顶部留空 `>= 158px`、底部留空 `>= 218px`（去底条） | `>= 58px` |

完整安全区与「零小字铁律」规范见：[`skills/cover-craft/references/safe-zones.md`](skills/cover-craft/references/safe-zones.md)

---

## 67 套精选视觉皮肤全览（`T01`–`T67`）

看图选编号（如 `T11`）或英文名（如 `anodized-aluminum`），直接点菜套到任意骨架上：

![67 套精选视觉皮肤索引墙](assets/showcase/showcase_67_skins.jpg)

全部 67 套皮肤的精确 Hex 色板、材质纹理、描边与投影 Token 见：[`skills/cover-craft/references/skins.md`](skills/cover-craft/references/skins.md)

---

## 安装方式

### 方式一：一行命令安装（推荐）

```bash
npx skills add wuyexiong/cover-craft
```

### 方式二：手动安装到主流 AI 编程助手

克隆本仓库后，将 `skills/cover-craft` 目录复制或软链接到对应工具的 Skills 目录即可：

```bash
git clone https://github.com/wuyexiong/cover-craft.git
```

| AI 工具 | 全局 Skills 目录 | 项目级目录 |
| :--- | :--- | :--- |
| **Antigravity** | `~/.gemini/antigravity/skills/cover-craft` | `.agents/skills/cover-craft` |
| **Claude Code** | `~/.claude/skills/cover-craft` | `.claude/skills/cover-craft` |
| **Codex CLI** | `~/.codex/skills/cover-craft` | `.agents/skills/cover-craft` |
| **Cursor** | `~/.cursor/skills/cover-craft` | `.cursor/skills/cover-craft` |

---

## 怎么用（直接看图点菜）

装好 Skill 后，无需记忆复杂参数，直接用中文或英文对 AI 下单即可：

```text
用 cover-craft，骨架选 S06（真实界面红箭批注），皮肤选 T11（阳极氧化铝），
根据我这篇稿子，一次性输出 YouTube / B站 / 小红书 / 抖音 4 张封面。
```

```text
保持现在的 S06 骨架不变，把皮肤分别换成 T05（苹果白瓷）、T11（阳极氧化铝）
和 T47（意式水磨石），出 3 套给我做手机缩略图对比！
```

```text
用 cover-craft 帮我挑 3 个最适合这期「性能实测对比」视频的骨架，
要求至少包含 1 个亮色破圈皮肤。
```

---

## 本地一键体验渲染 + 手机缩略图对比墙

仓库自带零硬编码、零复杂依赖的 Node 脚本，自动探测本机 Chrome / Edge / Brave（配合 `puppeteer-core`）或 `playwright`，开箱即可运行自带的 `S06 + T11` 示例：

```bash
# 安装轻量 puppeteer-core（直接复用你电脑里已有的 Chrome，无需下载几百 MB 内核）
npm install

# 渲染自带的 S06 + T11 四平台示例，并开启 --strict 安全区 + 最小字号自动质检
npm run demo

# 生成默认 236px 手机信息流缩略图对比墙（支持红线安全区开关、亮暗背景切换、收藏挑图）
npm run compare
# 用浏览器打开 tmp/demo-out/covers_compare.html 即可直观对比！
```

> 若服务器或无头环境未安装系统 Chrome，可改用：`npm install -D playwright && npx playwright install chromium`。

### 脚本命令行用法

```bash
# 批量渲染并严格质检（有越界或小于 52/54/58px 文字时自动报错）
node skills/cover-craft/scripts/render.mjs \
  --input skills/cover-craft/examples/demo-batch.json \
  --out ./my-covers \
  --strict

# 渲染单张封面 HTML
node skills/cover-craft/scripts/render.mjs \
  --input ./cover_16x9_1920x1080.html \
  --out ./cover_16x9.png \
  --format 16x9 \
  --strict

# 为任意封面输出目录生成手机缩略图对比墙
node skills/cover-craft/scripts/build-compare.mjs \
  --dir ./my-covers \
  --out ./my-covers/covers_compare.html
```

---

## 仓库目录结构

```text
cover-craft/
├── README.md                              # 英文主文档
├── README_ZH.md                           # 中文主文档（本页）
├── LICENSE                                # MIT 开源协议
├── package.json                           # demo / compare 快捷命令
├── assets/
│   └── showcase/                          # 4 张轻量可视化展示板（合计 < 1.4 MB）
│       ├── showcase_12_skeletons.jpg      # 12 大骨架矩阵
│       ├── showcase_fusion_magic.jpg      # 同骨架跨 4 皮肤融合示范
│       ├── showcase_4_platforms.jpg       # 4 平台安全区适配示范
│       └── showcase_67_skins.jpg          # 67 套皮肤索引全览
└── skills/
    └── cover-craft/                       # 标准 Agent Skill 核心包
        ├── SKILL.md                       # 精简核心指令（渐进式披露，中英双语触发）
        ├── references/
        │   ├── skeletons.md               # 12 套骨架几何与槽位规范（S01–S12）
        │   ├── skins.md                   # 67 套皮肤色板与材质 Token（T01–T67）
        │   └── safe-zones.md              # 4 平台安全区、零小字铁律与自检标准
        ├── scripts/
        │   ├── render.mjs                 # 跨平台 Headless Chromium 渲染与质检脚本
        │   └── build-compare.mjs          # 手机缩略图对比墙 HTML 生成器
        └── examples/
            ├── demo-batch.json            # 开箱可跑的 4 平台批处理配置
            └── s06-t11/                   # 4 张 S06 + T11 示例 HTML 模板
```

---

## 开源协议

基于 [MIT License](LICENSE) 开源，欢迎个人创作者、独立开发者与商业频道自由使用与二次定制。
