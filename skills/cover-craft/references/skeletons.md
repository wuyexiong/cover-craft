# 12 High-CTR Structural Skeletons (`S01`–`S12`)

> **Core Principle**: In a 200px mobile feed, **structure determines ~70% of scroll-stopping CTR**. Pick the skeleton that best expresses your video's narrative tension first, then dress it in any of the 67 skins from [`skins.md`](skins.md).

Visual preview of all 12 skeletons: [`../../assets/showcase/showcase_12_skeletons.jpg`](../../assets/showcase/showcase_12_skeletons.jpg)

---

## `S01` · `split-card` — 左文右卡数据牌 (Classic Text + Hero Data Card)
- **Visual Gravity**: Asymmetric 2-column balance — headline punch on the left, structured proof/metric card on the right (landscape) or stacked below (portrait).
- **Best Hooks**: Channel series consistency, product reviews, A-vs-B pricing/feature matchups, multi-episode playlists.
- **Content Slots**:
  - `badge` (top-left pill): eyebrow credibility (`9个月 157K★`)
  - `hook_a` (line 1): core subject (`关掉 IDE`)
  - `hook_b` (line 2, high-contrast sticker slab): punchline (`AI照样跑？`)
  - `card` (right/bottom): Brand label + status stamp (`非套壳`) + giant `hero_metric` (`41款AI`, `180–210px`) + `proof_bar` (`Rust 独立守护`)
  - `footer_pill` (bottom-left on 16:9, bottom full-width on XHS, omitted on Douyin): secondary anchor (`4万源码拆解`)
- **4-Platform Adaptation**:
  - `16x9`: Left column `~52%` text stack, right column `~43%` vertical hero card (or 2 stacked old-vs-new duel cards); BR `250×110` clear.
  - `4x3`: Top full-width 2-line headline, bottom horizontal card (`width <= 1020px`, left-aligned to clear BR `260×110`).
  - `xhs`: Top badge + 2-line headline → middle wide hero card → bottom anchor strip (`margin >= 84px`).
  - `douyin`: Drop bottom anchor strip; place badge + 2-line headline + hero card strictly inside `Y: 174px – 1420px`.

---

## `S02` · `bipolar-split` — 双极冲突分屏 (50/50 Polarity Split)
- **Visual Gravity**: Full-canvas 50/50 split (diagonal or vertical/horizontal) contrasting two opposing worlds: Dead vs Alive, OFF vs ON, Old vs New.
- **Best Hooks**: Radical before/after contrast, myth-busting, paradigm shifts where viewers grasp the tension in 0.1s without reading.
- **Content Slots**:
  - `top_bridge` (centered pill straddling the split, omitted on Douyin): context tag (`开源 157K★ ORCA 实测`)
  - `side_a` (left on landscape, top on portrait): visual metaphor (OFF power switch or slashed dead window) + `hook_a` (`关掉IDE`) + optional short stamp (`窗口彻底关闭`)
  - `divider`: high-voltage lightning slash or glowing center arrow circle (`→` / `↓`)
  - `side_b` (right on landscape, bottom on portrait): visual metaphor (ON lightning switch or glowing swarm) + giant `hero_metric` (`41款AI`) + `hook_b` sticker (`照样狂跑！`)
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: Left/Right 50/50 diagonal or vertical split; push right-side text slightly upward so BR `250/260×110` stays clean background.
  - `xhs`: Top/Bottom 50/50 diagonal split + bottom safe-zone anchor bar.
  - `douyin`: Shift the diagonal split upward by `~70px` so the bottom half sits comfortably above `Y = 1420px` (leaving `240px` clean bottom margin); omit top/bottom pills.

---

## `S03` · `center-diagram` — 单主角居中图解 (Center-Stage Visual Metaphor)
- **Visual Gravity**: Single centered visual storytelling diagram (Cause ✕ Severed Link → Glowing Core) occupying the hero middle band, anchored by one bold bottom headline.
- **Best Hooks**: System architecture breakdowns, "how it works under the hood", science/tech explainers, flagship deep-dives.
- **Content Slots**:
  - `badge` (top center, omitted on Douyin): eyebrow context (`开源 157K★ ORCA · Rust 后台守护`)
  - `diagram` (center SVG): Node A (dimmed/severed symbol) → dashed line + `✕` break badge → Node B (glowing core containing `hero_metric` with SVG `<text>` strictly `>= 56px` after scaling)
  - `headline` (bottom): `hook_a` (`关掉IDE`) + highlighted `hook_b` pill (`AI照样跑？`)
- **4-Platform Adaptation**:
  - `16x9`: Horizontal left→right diagram in center; centered bottom headline well clear of BR corner.
  - `4x3`: Slightly tighter horizontal diagram; bottom headline left-aligned to clear BR `260×110`.
  - `xhs`: Vertical top→bottom diagram (maintain `16–18px` dashed breathing gap around the `✕` badge) → bottom headline + anchor strip.
  - `douyin`: Vertical compact diagram + bottom headline strictly within `Y: 174px – 1420px`; drop eyebrow and footer strips.

---

## `S04` · `titan-numeral` — 零卡片巨数压屏 (Monumental Zero-Card Numeral)
- **Visual Gravity**: Zero cards, zero containers. One IMAX-scale hero numeral (`300px – 510px` tall) dominates the center, sliced across its waist or base by a full-bleed tilted ribbon (`rotate(-1.6deg)`).
- **Best Hooks**: Unbelievable headline stats (`157K★`, `$0`, `99%`, `41`), ultimate mobile-thumbnail survivor at tiny sizes.
- **Content Slots**:
  - `badge` (top eyebrow): short framed title (`— 开源黑马 ORCA · 4万源码起底 —`)
  - `titan_numeral`: massive number (`157K★` or `41`) with unit top-aligned or inline so nothing overlaps
  - `slash_ribbon`: full-width (`106%`, `margin-left: -3%`, `rotate(-1.6deg)`) high-contrast banner carrying `hook_a · hook_b` (`关掉IDE · AI照样跑？`)
  - `proof_bar` (bottom pill): concise takeaway (`41款AI · Rust 后台独立守护`)
- **4-Platform Adaptation**:
  - `16x9`: `360–510px` numeral, single-line slash ribbon, centered bottom pill (`Y <= 950`).
  - `4x3`: `300–380px` numeral, left-aligned bottom pill (`right <= 1160px`) to clear BR `260×110`.
  - `xhs`: `300–340px` numeral + 2-line high-impact slash ribbon + bottom pill.
  - `douyin`: Place eyebrow/numeral/2-line ribbon cleanly in `Y: 174px – 1416px`; omit bottom footer pill if cramped.

---

## `S05` · `kinetic-bands` — 三段通栏大字报 (3-Band Edge-to-Edge Billboard)
- **Visual Gravity**: Zero cards, zero illustrations. Three full-bleed horizontal bands stacked edge-to-edge with extreme foreground/background polarity flips (e.g., Black → Volt Lime → Black).
- **Best Hooks**: Short-form viral hooks, sharp opinions, 5-meter readability billboards, pure typographic authority.
- **Content Slots**:
  - `band_1` (top): `hook_a` (`关掉IDE`) + bold status icon (`✕`) + compact corner tag (`157K★ ORCA`)
  - `band_2` (middle hero band, thickest & brightest): giant `hook_b` (`AI照样狂跑！`, `184–244px`)
  - `band_3` (bottom): concise stat/mechanism (`41款AI / Rust守护`)
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: 3 horizontal bands filling `1080px` height; apply `padding-right: 280px` on Band 3 so BR `250/260×110` is pure background color.
  - `xhs`: 3 tall bands (Band 2 splits into 2 giant lines `41款AI` / `照样狂跑！`) + clean bottom proof line inside `88px` safe margin.
  - `douyin`: Wrap the 3 bands cleanly between `Y: 174px` and `Y: 1418px` (top and bottom safe margins stay solid matte outer band color, zero text).

---

## `S06` · `ui-arrow` — 真实界面红箭批注 (Annotated Real-UI Close-Up)
- **Visual Gravity**: Tilted zoomed-in software/macOS/browser window (`rotate(-3.5deg)`) with a hand-drawn glowing circle + curved red arrow pointing directly at a crucial UI control (e.g., Close button, Toggle, Price), overlaid at the bottom by a counter-tilted (`rotate(+1.6deg)`) payoff card.
- **Best Hooks**: Real-world demos, hands-on benchmarks, shocking software behavior, classic high-CTR YouTube tech realism. *(Proven fusion star: pairs effortlessly with `T05`, `T11`, `T47`, `T61`!)*
- **Content Slots**:
  - `action_hook` (top center, next to arrow origin): 3–5 chars (`点了关闭`)
  - `badge` (top-right pill, omitted on Douyin): `157K★ ORCA`
  - `ui_window` (tilted `-3.5deg`): authentic window chrome + bold abstract colored progress/workflow bars (ZERO tiny fake text!) + target UI button circled by hand-drawn SVG marker
  - `payoff_card` (tilted `+1.6deg`, overlapping bottom of window): inner status tag (`● 后台 Rust 独立守护`) + giant `hook_b` (`41款AI照样跑！`)
- **4-Platform Adaptation**:
  - `16x9`: Wide window + prominent bottom-center payoff card; keep bottom-right corner behind/below card clear of `250×110`.
  - `4x3`: Shift window & payoff card left (`right <= 1160px`) so BR `260×110` stays untouched.
  - `xhs`: Inset tilted payoff card to `left/right: 96px` so rotated corners stay strictly `>= 84px` from edges; add bottom anchor strip.
  - `douyin`: Drop top badge & bottom strip; place `action_hook` at `Y ~ 182px` and tilted payoff card bottom `<= 1430px`.

---

## `S07` · `depth-cascade` — 对角三层景深叠卡 (Diagonal 3-Layer Z-Depth Cascade)
- **Visual Gravity**: Three overlapping cards advancing along the Z-axis from dark recessed background (Step 1: Old/Failed) → mid glowing bridge (Step 2: Mechanism) → bright foreground hero card (Step 3: Payoff).
- **Best Hooks**: Architecture layers, causal chains ("A fails → B takes over → C wins"), modern SaaS / Linear / Apple Keynote storytelling.
- **Content Slots**:
  - `layer_1` (back, darkest): `✕` + struck-through `hook_a` (`关掉 IDE`)
  - `layer_2` (middle, glowing accent border): active indicator dot + mechanism (`Rust 后台独立接管`)
  - `layer_3` (front, brightest & largest): giant `hero_metric` (`41款AI`) + contrast bar `hook_b` (`照样后台狂跑！`)
  - `badge` (top-right on landscape, omitted on Douyin): `开源 157K★ ORCA`
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: Cascade diagonally from top-left to bottom-right; stop `layer_3` well before BR `260×110` (or keep `layer_3` bottom `<= 945px`).
  - `xhs` / `douyin`: Stack vertically expanding from narrower (`layer_1`) to full safe width (`layer_3`) to create telescopic perspective; respect Douyin `T >= 182 / B >= 242`.

---

## `S08` · `benchmark-bars` — 实测双轨柱状对比 (Live Benchmark Bar Chart)
- **Visual Gravity**: Lab-grade telemetry canvas with a top headline and two massive horizontal comparison bars dominating 60% of the frame — one short severed failure bar (`~17%` cut by a red vertical stop-line) vs one `100%` full-width glowing winner bar.
- **Best Hooks**: Performance benchmarks, cost reductions, speedups, reliability tests, authoritative geek reviews.
- **Content Slots**:
  - `headline` (top): `hook_a + context` (`关掉IDE 实测对比`) + right `badge` (`157K★ ORCA`)
  - `track_1` (loser): label (`传统 IDE 终端`) + right metric (`0% 存活`) + short muted bar (`17%`) cut by thick red stop line + inline callout (`✕ 关窗立刻中断`)
  - `track_2` (winner): label (`ORCA · Rust 后台守护`) + right metric (`100% 满载狂跑`) + 100% glowing gradient bar embedding giant `hook_b` (`41款AI 照样跑！`) + badge (`全线存活`)
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: Bottom of Track 2 ends above `Y = 945px` (clean `>= 130px` bottom band avoids BR timestamp automatically).
  - `xhs`: Stack Track 1 & Track 2 generously (each label row + thick bar) + bottom proof pill.
  - `douyin`: Drop top badge & bottom pill; fit title + 2 thick comparison tracks cleanly in `Y: 178px – 1418px`.

---

## `S09` · `bento-grid` — 错位 2×2 苹果便当盒 (Interlocked 2×2 Apple Bento Grid)
- **Visual Gravity**: High-contrast dark canvas divided into 4 large rounded (`34px`) color-blocked Bento tiles with uniform `24px` gutters and interlocked proportions (`58/42` top row, `44/56` bottom row).
- **Best Hooks**: Multi-angle product launches, Apple-style feature summaries, combining 1 hook + 2 proof stats + 1 payoff in perfect order.
- **Content Slots** *(max 1 giant headline + 1 `>= 52/56/58px` subline per tile!)*:
  - `tile_1` (top-left light tile): eyebrow (`ORCA 源码实测`) + `hook_a` (`关掉IDE ✕`)
  - `tile_2` (top-right warm accent tile): `stat_1` (`157K★`) + short label (`GitHub 开源黑马`)
  - `tile_3` (bottom-left vibrant accent tile): `stat_2` (`41款AI`) + short label (`多模型并行调度`)
  - `tile_4` (bottom-right dark outline tile): `hook_b` (`照样狂跑！`) + mechanism (`Rust 后台独立守护`)
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: 2×2 interlocked grid (`1.42fr 1fr` over `1fr 1.42fr`) with bottom safe padding `124–132px` clearing BR duration cleanly.
  - `xhs` / `douyin`: 3-row Bento (Row 1 full-width `tile_1`, Row 2 side-by-side `tile_2` + `tile_3`, Row 3 full-width `tile_4`); on Douyin pad top `176px` and bottom `240px`.

---

## `S10` · `spec-pillars` — 顶幕底三联指标柱 (Inverted-T Hero Banner × 3 Metrics)
- **Visual Gravity**: Inverted-T executive architecture — a full-width dark rounded Hero Banner across the top half announcing the core tension, supported by 3 equal-width bright metric pillars with color-coded top accent bars below.
- **Best Hooks**: Business teardowns, flagship hardware/software spec sheets, research reports backed by 3 concrete numbers.
- **Content Slots**:
  - `hero_banner` (top): eyebrow (`★ 开源黑马 ORCA · 4万源码深度实测 ★`) + single/two-line `hook_a + hook_b` (`关掉IDE AI照样跑？`)
  - `pillar_1`, `pillar_2`, `pillar_3` (bottom 3 columns): each has an `18px` colored top bar + giant stat (`157K★` / `41款` / `Rust`) + 1 short `>= 52–58px` descriptor
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: Full-width hero banner over 3-column grid; bottom padding `124–132px` clears BR duration badge across all 3 columns.
  - `xhs`: Hero banner + 3 stacked or 3-column tall pillars (if 3 columns on 1242px, ensure each pillar label `>= 54px` or stack 3 horizontal spec strips!) + dark bottom anchor bar.
  - `douyin`: Hero banner + 3 horizontal or clean 3-column pillars inside `Y: 176px – 1420px`, min font `>= 58px`.

---

## `S11` · `chat-clash` — 双气泡对话问答 (Staggered Chat Q&A Clash)
- **Visual Gravity**: Native social messenger reflex — a top-left light Question Bubble (with bottom-left tail) posing the viewer's pain point or skepticism, answered by a bottom-right saturated Reply Bubble (with bottom-right tail) delivering the twist.
- **Best Hooks**: Relatable pain points, Q&A myth-busting, conversational storytelling, ultra-high native CTR on Xiaohongshu & Douyin.
- **Content Slots**:
  - `sender_a` (above left bubble): context (`传统 IDE 痛点`)
  - `bubble_a` (left-aligned, `border-radius: 44px 44px 44px 10px`): icon (`✕`) + `hook_a` question (`把 IDE 彻底关掉？`)
  - `sender_b` (right-aligned above right bubble): proof (`★ ORCA 开源 157K · Rust 守护`)
  - `bubble_b` (right-aligned, `border-radius: 44px 44px 10px 44px`): `hero_metric + hook_b` (`41款AI 照样狂跑！`)
  - `receipt` (bottom-left, omitted on Douyin): status (`✓ 已读 · 4万源码实测`)
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: Staggered diagonal pair with `134–138px` bottom clearance so right bubble never enters BR duration zone; left-aligned read receipt sits safely on the left.
  - `xhs`: Generous vertical breathing room between bubbles (`margin >= 88px`), bottom-left read receipt.
  - `douyin`: Omit top sender/bottom receipt if tight; fit both big bubbles cleanly inside `Y: 182px – 1418px` with `>= 58px` minimum text.

---

## `S12` · `cli-receipt` — 极客终端命令回执 (Live CLI Command Receipt)
- **Visual Gravity**: Full-canvas glowing modern terminal window (Warp/macOS style) stripped of all noise — just 3 giant high-contrast rows telling a complete cause-and-effect story: `$ Command [STATUS]` → glowing divider → `▶ Big Result!` → solid colored receipt bar.
- **Best Hooks**: GitHub open-source launches, CLI/AI coding tools, Rust/Linux/DevOps deep-dives, instant developer recognition.
- **Content Slots**:
  - `window_bar`: macOS traffic-light dots (`22–26px`) + right `badge` (`ORCA 开源 157K★`)
  - `cmd_row`: prompt (`$`) + `hook_a` (`关掉 IDE`) + right status pill (`✕ 已退出`)
  - `output_row`: arrow (`▶`) + giant `hero_metric + hook_b` (`41款AI 照样跑！`)
  - `receipt_bar` (bottom solid strip inside terminal): `✓ Rust 后台独立守护` + right stat (`100% 存活`)
- **4-Platform Adaptation**:
  - `16x9` / `4x3`: Full-width terminal frame ends `124–132px` above canvas bottom so BR duration zone sits cleanly in the outer dark margin.
  - `xhs`: Tall terminal window (`margin >= 88px`), wrapping `cmd_row` and `output_row` cleanly with giant type (`>= 54px`).
  - `douyin`: Terminal frame strictly spans `Y: 176px – 1420px`, min font `>= 58px`, zero tiny prompt paths or fake log lines.
