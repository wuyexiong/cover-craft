<div align="center">

# 🎨 Cover-Craft v2

**基于第一性原理的高点击全平台视频封面与包装决策引擎 & Agent Skill**
**18 大高点击率构图骨架 × 67 套精选材质皮肤 = 1,206 种组合 · 三大心理切角提案 · 9 维视觉与标题互补质检**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent_Skill-Claude_%7C_Antigravity_%7C_Codex_%7C_Cursor-10F5A0)](#安装方式)
[![组合数](https://img.shields.io/badge/可编程组合-18_骨架_%C3%97_67_皮肤_%3D_1,206-FF5C1A)](#18-大高点击率封面骨架s01s18)

[**English**](README.md) | **简体中文**

</div>

---

做自媒体视频封面，用传统 AI 生图（图像大模型）最容易踩三个致命坑：**中文字崩坏乱码**、**在手机 200px 信息流缩略图里字太小看不清**、以及**标题被 B站/YouTube 右下角时长角标或抖音上下 UI 挡死**；而让大模型每次从零手写多端 HTML，又容易遇到**耗时慢、旋转越界、纯 CSS 色块感重、Google Fonts 网络超时回退变细**的问题。

**Cover-Craft v2** 将高点击率封面方法论全面升级为一套 **确定性 JSON 参数化编译引擎 + 零依赖 Headless Chrome CDP 渲染器 + 8 维自动质检 Agent Skill**：

1. **先立第一性三切角与「标题 × 封面」悬念方程** —— 拒绝封面复读视频标题（自动审计标题词组重合率，目标互补度 `>= 65%`）；默认从 **⚠️ 损失避坑角（`loss`）**、**📉 百倍量级角（`magnitude`）**、**⚡ 反常识悖论角（`paradox`）** 三个截然不同的心理杠杆切入提案，而非无意义的微调换色。
2. **再选构图骨架（`S01`–`S18`）与真实视觉锚点** —— 手机 200px 信息流中，**构图骨架与视觉锚点决定 ~70% 的首眼停滑点击率**（内置 34+ 矢量图标，涵盖 0–4 词 YouTube 少字巨物图腾封 `S17`、100x 断崖曲线封 `S18`、真机截图放大镜 `S15`、真人抠图人像封 `S14` 等）。
3. **秒级出齐多平台 + 9 维质检 + 包装决策舱** —— 一条命令编译并渲染 **16:9（YouTube/B站/X）**、**4:3（B站信息流）**、**小红书 3:4**、**抖音 3:4**（及可选 **视频号 6:7**），并在决策舱中支持 **`140px` 极限眯眼测试**、真实信息流卡片遮罩与标题互补度实时打分。

---

## 18 大高点击率封面骨架（`S01`–`S18`）

### 经典构图骨架矩阵（`S01`–`S12`）
![Cover-Craft 12 大经典高点击率骨架](assets/showcase/showcase_12_skeletons.jpg)

### v2 新增：真实视觉锚点骨架（`S13`–`S16`，打破纯 CSS 色块感）
![Cover-Craft v2 四大视觉锚点新骨架](assets/showcase/showcase_v2_visual_anchors.jpg)

| 编号 | 英文 Slug | 骨架名称 | 最适配的内容钩子 |
| :--- | :--- | :--- | :--- |
| **`S01`** | `split-card` | 左文右卡数据牌 | 栏目系列化更新、产品横评、稳定频道品牌识别 |
| **`S02`** | `bipolar-split` | 双极冲突分屏 | 关/开、死/活、旧 vs 新，0.1 秒无需读字的直觉反差 |
| **`S03`** | `center-diagram` | 单主角居中图解 | 底层原理拆解、系统架构大片、硬核科普频道 |
| **`S04`** | `titan-numeral` | 零卡片巨数压屏 | 超级数字背书（`157K★` / `降价90%`），抗小图之王 |
| **`S05`** | `kinetic-bands` | 三段通栏大字报 | 满幅高反差荧光色带，5 米外可读，短视频暴力停滑 |
| **`S06`** | `ui-arrow` | 真实界面红箭批注 | 硬核实测、软件神细节（支持嵌入真实截图），YouTube 原生爆款感 |
| **`S07`** | `depth-cascade` | 对角三层景深叠卡 | Z 轴前中后三层演进，Apple / Linear 级现代架构质感 |
| **`S08`** | `benchmark-bars` | 实测双轨柱状对比 | 性能跑分、成本效率碾压（18% 掐断 vs 100% 满载） |
| **`S09`** | `bento-grid` | 错位 2×2 苹果便当盒 | Apple Keynote 级现代美学，四维卖点清晰并列 |
| **`S10`** | `spec-pillars` | 顶幕底三联指标柱 | 倒 T 型商业研报、大厂规格发布、三大硬核数据背书 |
| **`S11`** | `chat-clash` | 双气泡对话问答 | 原生社交问答心理反射，痛点直问反转，小红书/抖音高点击 |
| **`S12`** | `cli-receipt` | 极客终端命令回执 | GitHub 开源、AI Agent/CLI 工具，开发者一眼共振 |
| **`S13`** | `vs-arena` | 双雄图标对决 | 巨型品牌/模型图标同台 PK + 高压 `VS` 核心（如 `Claude vs VS Code`） |
| **`S14`** | `spotlight-portrait` | 主角人像气场封 | 真人透明抠图（自动轮廓光晕）/ IP 肖像 + 肩部巨字标题 |
| **`S15`** | `browser-zoom` | 真机截图放大镜 | 真实产品/网页抓包截图 + 发光圆形光学放大镜聚焦特写 |
| **`S16`** | `tier-podium` | 封神榜阶梯评级 | 爆款 `S / A / B` 分级榜单 + 真实工具图标芯片 + 黑马封神印章 |
| **`S17`** | `icon-crisis` | 巨物图腾冲击封 | **YouTube/Fireship 0–4 词极简模式**：单一巨型斜杠危机/皇冠图腾 + 极短印章（`<= 3` 视觉组块，`140px` 秒懂） |
| **`S18`** | `cliff-curve` | 断崖曲线反差封 | **100x 量级前注意几何**：断崖暴跌（`4.2GB → 12MB`）或火箭拉升发光遥测曲线 |

完整第一性原理、几何槽位与视觉锚点规范见：
- 高点击封面五大第一性原理与三切角规范：[`skills/cover-craft/references/first-principles.md`](skills/cover-craft/references/first-principles.md)
- 18 套骨架规范：[`skills/cover-craft/references/skeletons.md`](skills/cover-craft/references/skeletons.md)
- JSON 声明式规格与 34+ 内置图标清单：[`skills/cover-craft/references/spec-schema.md`](skills/cover-craft/references/spec-schema.md)

---

## 结构 × 皮肤自由融合（18 × 67 = 1,206 种组合）

锁定一个高转化骨架（例如 `S06` 或 `S13`），只需切换皮肤编号，即可由 Token 引擎在毫秒级生成不同频道调性或亮色反杀暗黑信息流的多套方案：

![同一骨架 S06 套用 4 种完全不同材质皮肤的效果对比](assets/showcase/showcase_fusion_magic.jpg)

---

## 一键多端自适应 + 8 维自动化视觉质检

每次出图自动通过 `render.mjs --strict` 进行 8 维像素级 DOM + SVG 扫描（最小字号、安全区避让、视口裁切、容器文字溢出、元素碰撞重叠、WCAG 亮度对比度、字数密度与限流敏感词拦截），并采用离线光学重字重合成（彻底告别 Google Fonts 慢加载）：

![4 平台自动适配安全区与红绿虚线质检红线示意](assets/showcase/showcase_4_platforms.jpg)

| 规格代号 | 适配平台 | 分辨率 | 强制安全区红线 | 全场最小字号底线 |
| :--- | :--- | :---: | :--- | :---: |
| **`16x9`** | YouTube / B站横屏 / X / 视频号横屏 | `1920 × 1080` | 右下角 `250 × 110px` 绝对留空（避让时长角标） | `>= 52px` |
| **`4x3`** | B站信息流 | `1440 × 1080` | 右下角 `260 × 110px` 绝对留空 | `>= 52px` |
| **`xhs`** | 小红书 3:4 信息流 | `1242 × 1660` | 四周安全边距 `>= 84px`（推荐 `100px+`） | `>= 54px` |
| **`douyin`** | 抖音主页网格 / 搜索页 / 精选 | `1242 × 1660` | 顶部留空 `>= 158px`、底部留空 `>= 218px`（去底条） | `>= 58px` |
| **`wechat`** *(可选)* | 微信视频号 6:7 竖屏卡片 | `1080 × 1260` | 顶 `>= 76px`、底 `>= 92px`、左右 `>= 68px` | `>= 52px` |

完整安全区与 8 维质检规范见：[`skills/cover-craft/references/safe-zones.md`](skills/cover-craft/references/safe-zones.md)

---

## 67 套精选视觉皮肤全览（`T01`–`T67`）

看图选编号（如 `T11`）或英文名（如 `anodized-aluminum`），直接套到任意 16 套骨架上：

![67 套精选视觉皮肤索引墙](assets/showcase/showcase_67_skins.jpg)

全部 67 套皮肤的精确色板与材质 Token 见：[`skills/cover-craft/references/skins.md`](skills/cover-craft/references/skins.md)

---

## 安装方式

### 方式一：一行命令安装 Agent Skill（推荐）

```bash
npx skills add wuyexiong/cover-craft
```

### 方式二：手动安装到主流 AI 编程助手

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

## 怎么用（自然语言点菜 / 声明式 CLI）

### 1. 直接对 AI 助手说话
```text
用 cover-craft，骨架选 S13（双雄图标对决）配 T61（炭黑荧光黄）和 T05（苹果白瓷），
对比 VS Code 与 Claude Code，一次性出齐 YouTube / B站 / 小红书 / 抖音封面并打开信息流对比墙。
```

```text
用 cover-craft 的 S15（真机截图放大镜）+ T11（阳极氧化铝），把 ./benchmark.png 嵌进去，
帮我生成全平台封面并跑 --strict 质检。
```

### 2. 本地零依赖一键体验（无需 `npm install`！）

只要电脑已安装 Chrome / Edge / Brave（Node.js `>= 22`），克隆仓库后**无需安装任何 npm 依赖**即可直接驱动原生 Chrome CDP 极速出图：

```bash
# 一键编译 4 套 v2 旗舰样张（16 张全平台封面）+ 8 维严格质检 + 生成真实平台信息流模拟对比墙
npm run demo
# 浏览器打开 tmp/demo-v2/covers_compare.html，直接体验 YouTube/B站/小红书/抖音真实信息流卡片预览！
```

### 3. 命令行直接生成与检索（`cli.mjs`）

```bash
# 一行命令免写 JSON，同时生成多套皮肤 A/B 矩阵 + 4 平台 PNG + 对比墙
node skills/cover-craft/scripts/cli.mjs generate \
  --skeleton S13 \
  --skin T05,T11,T61 \
  --badge "硬核实测对决" \
  --hook-a "谁才是真神？" \
  --hook-b "实测直接封神！" \
  --logo-a vscode \
  --logo-b claude \
  --out ./my-covers \
  --strict \
  --compare

# 检索全部 16 套骨架、67 套皮肤（可按 --mood bright|dark|editorial|tactile 筛选）与 34+ 内置图标
node skills/cover-craft/scripts/cli.mjs catalog
```

---

## 仓库目录结构

```text
cover-craft/
├── README.md                              # 英文主文档
├── README_ZH.md                           # 中文主文档（本页）
├── LICENSE                                # MIT 开源协议
├── package.json                           # cover-craft CLI bin 与 demo 快捷命令
├── assets/
│   └── showcase/                          # 5 张轻量可视化展示板
│       ├── showcase_12_skeletons.jpg      # S01–S12 经典骨架矩阵
│       ├── showcase_v2_visual_anchors.jpg # S13–S16 真实视觉锚点新骨架
│       ├── showcase_fusion_magic.jpg      # 同骨架跨 4 皮肤融合示范
│       ├── showcase_4_platforms.jpg       # 4 平台安全区适配示范
│       └── showcase_67_skins.jpg          # 67 套皮肤索引全览
└── skills/
    └── cover-craft/                       # 标准 Agent Skill 核心包
        ├── SKILL.md                       # 核心工作流指令（JSON 优先 + 自定义 HTML 逃生舱）
        ├── engine/                        # 零依赖参数化编译内核
        │   ├── skins.mjs                  # 67 套皮肤色板、跨表面对比度与程序化纹理引擎
        │   ├── skeletons.mjs              # S01–S16 统一骨架注册表与编译器
        │   ├── skeletons-classic.mjs      # S01–S12 四端自适应骨架实现
        │   ├── skeletons-visual.mjs       # S13–S16 真实视觉锚点骨架实现
        │   ├── icons.mjs                  # 34+ 内置矢量品牌/动作图标与本地图片内嵌解析器
        │   ├── typography.mjs             # 离线重字重光学合成、CJK 均衡断行与运行时自适应缩放
        │   └── formats.mjs                # 5 大平台规格红线与组件基础样式
        ├── references/
        │   ├── spec-schema.md             # spec.json 声明式语法与视觉槽位速查
        │   ├── skeletons.md               # 16 套骨架几何与槽位规范（S01–S16）
        │   ├── skins.md                   # 67 套皮肤色板与材质目录（T01–T67）
        │   └── safe-zones.md              # 平台安全区与 8 维自动质检标准
        ├── scripts/
        │   ├── cli.mjs                    # 统一 CLI（generate / compile / render / compare / catalog）
        │   ├── compile.mjs                # JSON / CLI -> 多平台 HTML 毫秒级确定性编译器
        │   ├── render.mjs                 # Playwright / Puppeteer / 零依赖原生 Chrome CDP 渲染与 8 维质检
        │   └── build-compare.mjs          # 手机缩略图 + 真实平台信息流模拟对比墙生成器
        └── examples/
            ├── demo-spec.json             # v2 声明式多骨架多皮肤旗舰示例
            ├── demo-batch.json            # v1 HTML 清单兼容示例
            └── s06-t11/                   # 4 张独立 HTML 模板示例
```

---

## 开源协议

基于 [MIT License](LICENSE) 开源，欢迎个人创作者、独立开发者与商业频道自由使用与二次定制。
