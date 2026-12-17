# First Principles of High-CTR & High-Retention Video Covers

Distilled from MrBeast's production manual, Veritasium (*Clickbait is Unreasonably Effective* / Loewenstein's Information-Gap Theory), Paddy Galloway & Jay Alto's packaging frameworks, Fireship/MKBHD/Theo tech-channel empirics, and YouTube Studio `Test & Compare` A/B data.

---

## 1. The 5 Foundational Axioms

1. **300ms Pre-Attentive Bandwidth (`<= 3` Visual Chunks)**
   - At `180–240px` mobile width (`140px` sidebar/grid), human visual cortex processes **faces/eyes, sharp luminance contrast, familiar symbols (logos/numbers), and geometric anomalies** *before* slow reading starts.
   - **Rule**: Cap every cover at **2–3 visual chunks**. Micro tweaks (shifting text 10px, changing dark blue to navy) produce **inconclusive** A/B results; only macro structural/conceptual shifts move CTR.

2. **The Information-Gap Equation (`Cover + Title = Open Loop`, Zero Parroting)**
   - Curiosity is cognitive tension triggered by a missing link between a familiar premise and an anomalous outcome.
   - **Anti-Parrot Law**: If `videoTitle` says *"Why I Migrated Our Backend to Rust"*, the cover MUST NOT say *"Migrating Backend to Rust"*. Instead, the cover shows the **visual anomaly/proof** (`4GB → 12MB` cliff drop or `VS Code ✕ → 10x`), while the title supplies rational context.
   - `render.mjs` automatically audits lexical overlap against `videoTitle` (`title_parrot`): aim for **`>= 65%` Title Synergy (`<= 35%` word overlap)**.

3. **Gestalt Pattern Interrupt (Break the Baseline)**
   - Standard "polite tech card + product name" triggers banner blindness. Hijack attention via:
     - **100x Magnitude Disparity**: `$200/mo → $0`, `4GB → 12MB`, `100,000 LoC → 1 Binary` (`S18`, `S04`, `S08`).
     - **Totem Crisis / Tribal Clash**: Familiar daily tool/framework emblem under threat or dethroned (`S17`, `S13`, `S02`).
     - **Authentic Proof / Emotion**: Real telemetry zoom loupe (`S15`), annotated close-up (`S06`), or restrained creator expression (`S14`).

4. **Watch-Time Coupling (`Legitbait` > `Clicktrap`)**
   - YouTube `Test & Compare` crowns winners by **Watch-Time Share**, not raw CTR. Deceptive clickbait frequently scores #1 in initial CTR yet **loses** overall because viewers bounce in the first 30 seconds.
   - **First-15-Second Contract**: Only put a claim/visual on the cover that the video explicitly validates or enters within the **first 5–15 seconds**.

5. **Platform Shelf Physics**
   - **YouTube (`16x9`)**: *Image > Text*. Ultra-minimalist `0–4` words (`<= 10u`, e.g., `S17`, `S18`, `S13`) often outperform dense text cards.
   - **Bilibili (`4x3` / `16x9`)**: Strong visual anchor (logo/UI/portrait) + `6–12` CJK char contrarian thesis + hard proof stat.
   - **Xiaohongshu (`3:4`)**: High aesthetic trust (Swiss paper, porcelain, terrazzo, clean UI) + front-loaded outcome/ranking (`S16`, `S01`, `S14`).
   - **Douyin / WeChat Channels (`3:4` / `6:7`)**: Profile-grid highway sign — strip secondary badges/footers, keep 1 giant topic hook inside strict safe margins.

---

## 2. Mandatory 3-Angle Packaging Triad (For Multi-Variant Proposals)

When proposing A/B options for a video, **never generate 3 skin recolors of the exact same sentence**. Generate **3 distinct psychological angles** (tagged via `"angle"` in `spec.json`):

| Angle Key | Badge in Cockpit | Psychological Lever | Best Skeletons | Example Cover Hook (paired with Title) |
| :--- | :--- | :--- | :--- | :--- |
| **`"loss"`** | `⚠️ 损失避坑角` | Loss aversion (~2× stronger than gain), FOMO, "stop making this mistake" | `S17` (`icon-crisis`), `S06` (`ui-arrow`), `S11` (`chat-clash`) | Giant slashed IDE totem + `淘汰？` / `别再硬扛！` |
| **`"magnitude"`** | `📉 百倍量级角` | 100x quantitative shock, speed/cost/memory collapse or surge | `S18` (`cliff-curve`), `S04` (`titan-numeral`), `S08` (`benchmark-bars`) | Steep cliff drop `4GB → 12MB` + `暴降 99%！` |
| **`"paradox"`** | `⚡ 反常识悖论角` | Visual contradiction ("how is that even possible?"), David vs Goliath | `S13` (`vs-arena`), `S02` (`bipolar-split`), `S15` (`browser-zoom`) | `点了关闭` → `41款AI照样狂跑！` |
| **`"authority"`** | `🏆 权威封神角` | Definitive ranking, flagship teardown, creator personal verdict | `S16` (`tier-podium`), `S14` (`spotlight-portrait`), `S10` (`spec-pillars`) | `S/A/B` icon tier board + `黑马封神！` |
