# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

## [2026-12-31]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — art-style usage log updated (`roman`) after another book.

## [2026-12-29]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — cloud book-making is back on the Tokyo VPS itself: `cloud/run_book.sh` now takes a lock (one book at a time, others queue), resets a resource-limited `mb` worker account, runs Claude unattended, publishes to the bookshelf and cleans up. Set up with the new `cloud/setup_worker.sh`. No more throwaway Vultr machines, and the old reaper and cloud-init scripts are removed again. Online order limit is now 1 concurrent book. README entry updated.
- **`wjs-voicedrop-creating-motion-book`** — art-style usage log updated (`kirby`, `shadowpuppet`) after two more books.

## [2026-12-28]

### Added

- **`wjs-setup-china-vless`** — new gateway mode for apps that refuse to run when they detect a VPN on the phone. `scripts/gateway.sh` turns your Mac into a gateway on the same Wi-Fi: the iPhone only needs a manual IP and router address to exit via mainland China, and if the tunnel drops the phone goes offline instead of leaking your real address. The Mac's own traffic is unaffected. New trigger phrase: `把电脑当router`. README entry updated.

## [2026-12-25]

### Changed

- **`wjs-auditing-paper-trades`** — the price/time realism step now also covers look-ahead in sample selection: universe filters such as "not listed on another exchange within 30 days" or "never delisted" are unknowable at order time and can silently drop the unfavourable samples. Includes a worked example (a short-new-coins rule that passed once at t 3.4 falls to t 2.0 once the 73 excluded coins are added back) and a new row in the common-mistakes table. README entry updated.

## [2026-12-21]

### Added

- **`wjs-setup-china-vless`** — new skill: a temporary mainland-China exit ("回国 VPN") for when you are abroad. Spins up an hourly-billed Tencent Cloud CVM (default 上海, roughly ¥0.06/h), installs sing-box with VLESS-Reality + Shadowsocks-2022, checks the China exit IP end to end, and hands back Shadowrocket QR codes/links. One command tears down the instance, security group and SSH keys. Ships with `scripts/china-vless.mjs`. Trigger phrases: `开个回国VPN` / `删 yh` / `回国节点还在吗` / `/wjs-setup-china-vless`.

### Changed

- **`wjs-auditing-paper-trades`** — expanded from 5 to 7 steps: a new price/time realism step (last-trade and mid prices are not executable prices, coarse timestamp lattices can look ahead, exits need the same delay, push-book data should be cross-checked via REST) and a new one-shot holdout step with a sample-size estimate before pre-registering. README entry updated to match.

## [2026-12-12]

### Added

- **`wjs-auditing-paper-trades`** — new skill: paper-trade auditor that surfaces losses a backtest cannot see. Splits backtest profit into "executable" vs "unexecutable" trades by testing real order-book depth for each instrument, diagnoses cases where a paper-trade loss far exceeds the price move, and enforces a patching discipline (fix execution and measurement only — never adjust signal parameters). Ships with a fixed 5-step inspection flow and a mandatory log format. Trigger phrases: `巡检纸面实盘` / `回测能不能信` / `给策略打补丁` / `为什么这笔亏这么多` / `/wjs-auditing-paper-trades`.

## [2026-12-05]

### Removed

- **`wjs-running-dudu-town`** — private skill removed. It was briefly published to the public repository by mistake (added and updated twice on 2026-12-05) then deleted once recognized as private content; no other skills or documentation were affected.

## [2026-11-29]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — cloud workflow refactored from a persistent "mb" worker account to disposable Vultr VMs (`vhp-8c-16gb-amd`, $0.132/hr Tokyo): `cloud/run_book.sh` now creates a fresh machine, provisions it via the new `cloud/cloud-init.sh` (Node 22, uv, Chromium, Claude Code, engine, skill), runs the book unattended, pulls results back, publishes to the bookshelf, and destroys the machine. `cloud/reaper.sh` added to auto-destroy any motion-book instance running over 6 hours. `cloud/setup_worker.sh` removed (the mb account setup script is no longer needed).
- **`wjs-voicedrop-creating-motion-book`** — art style exploration period ended (2026-11-29): all kits are now complete. Step 2 no longer generates 3 candidate images with an independent judge panel; it now runs `node $S/list_kits.mjs` and picks the best existing kit directly. `scripts/list_kits.mjs` added.
- **`wjs-voicedrop-creating-motion-book`** — art style usage recorded: `pickleball-skills` → **matisse** (2026-11-29).

## [2026-11-28]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — two more art style usage assignments recorded:
  - `zhoushan-daiyu` → **bauhaus** (2026-11-27)
  - `tears` → **kurzgesagt** (2026-11-28)

## [2026-11-27]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three more art style usage assignments recorded (all 2026-11-27):
  - `qingshui-road` → **vangogh**
  - `rebound-or-crash` → **banknote**
  - `software-as-conversation` → **rubberhose**

## [2026-11-25]

### Added

- **`wjs-beacon-ticker-book`** — new skill: turns a US stock ticker into a 13-chapter "stock book" (9 written chapters + 3 live chapters + a one-page health checklist) published to `beacon.jianshuo.dev` and surfaced in the Beacon app's "Analysis" tab. A writer agent drafts each chapter; an independent reviewer audits every number before it goes live. The server runs fully unattended via `RUNBOOK.md`; `install.sh` self-updates from GitHub before each run. Ships with `scripts/fetch_facts.py`, `scripts/fetch_events.py`, `scripts/fetch_daily.py`, `scripts/build.py`, `scripts/stamp_review.py`, `scripts/upload.py`, three live-chapter page templates (`live/`), `book.template.json`, `WRITING.md`, and `publish.sh`.

### Changed

- **`wjs-beacon-ticker-book`** — daily report feature added (`scripts/fetch_daily.py`) plus multiple refinements: `live/common.js`, live chapter templates, `scripts/stamp_review.py`, `scripts/build.py`, `book.template.json`, `WRITING.md`, `RUNBOOK.md`, `install.sh`, and `publish.sh` updated.
- **`wjs-voicedrop-creating-motion-book`** — three more art style usages recorded:
  - `reflexivity` → **banknote** (2026-11-23, after the previous daily docs refresh)
  - `ai-waves` → **nouveau** (2026-11-25)
  - `crwv` → **nouveau** (2026-11-25)
- **`.gitignore`** — added `__pycache__` to avoid committing Python bytecode from the new beacon-ticker-book scripts.

## [2026-11-23]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — four art style usage assignments recorded (all 2026-11-23):
  - `bad-mood` → **kusama**
  - `latest-siri` → **bauhaus**
  - `one-option-trade` → **banknote**
  - `steady-in-her-storm` → **egypt**

## [2026-11-21]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three art style usage assignments recorded:
  - `hangul` → **bauhaus** (2026-11-20)
  - `weightlessness` → **constructivism** (2026-11-21)
  - `cycle-investing-mastery` → **kurzgesagt** (2026-11-21)

## [2026-11-19]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three art style usage assignments recorded:
  - `no-echo` → **kusama** (2026-11-18, after the previous daily docs refresh)
  - `sleep-need` → **kurzgesagt** (2026-11-19)
  - `avoidant-attachment` → **vaporwave** (2026-11-19)

## [2026-11-18]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — one art style usage recorded:
  - `eye-care` → **matisse** (2026-11-18)

## [2026-11-17]

### Changed

- **`wjs-researching-company`** — output directory moved from `~/code/reports/<TICKER>-<date>/` to `~/Downloads/<TICKER>-<date>/` throughout (SKILL.md, all step descriptions, and `references/prompts.md`). The rolling predictions log likewise moves from `~/code/reports/predictions.tsv` to `~/Downloads/predictions.tsv`. Existing-research grep path updated from `~/code/reports/` to `~/Downloads/*-20*/`.
- **`wjs-teaching-english`** — added explicit auto-clone step: the mira repo is no longer kept permanently at `~/code/mira` (it is not jianshuo's repo and has been removed). The skill now checks and clones on demand (`[ -d ~/code/mira ] || git clone git@github.com:miravideo/mira.git ~/code/mira`) before running `build_lesson.py`; the online search-app API means no local `search.db` is required.
- **`wjs-voicedrop-creating-motion-book`** — `run_book.sh` now pins the Playwright version and auto-installs the matching browser when resuming a quota-interrupted run (撞额度换号续跑). One new art style usage recorded:
  - `sex-emotion-symmetry` → **flat2026** (2026-11-17)

## [2026-11-16]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — two `run_book.sh` reliability improvements:
  - **Pre-build audio check**: before starting each chapter, `run_book.sh` now reads the existing `<stem>.txt` source file and verifies the audiobook is already present (without triggering new TTS synthesis). If a legacy single-page book returns 404, the script exits immediately rather than renting a compute account or launching a Claude session for a book that cannot be processed.
  - **Full reset on restart**: `run_book.sh` now clears the entire `~/art-films` directory at the start of each run (previously it only deleted the current book's subdirectory), eliminating stale chapter-name `.txt` files, still frames, and leftover artifacts from previous books that could bleed into the new run.
- **`wjs-voicedrop-creating-motion-book`** — four art style usage assignments recorded (all 2026-11-16):
  - `weimob-youzan` → **pop**
  - `baixing-story` → **hopper**
  - `hang-seng-index` → **banknote**
  - `diamond-sutra` → **dunhuang**

## [2026-11-15]

### Changed

- **Multiple skills** — internal tool paths migrated from `~/code/` to `~/code/lab/` to consolidate under the new lab monorepo layout. Skills updated: `wjs-distilling-style` (Style Cards directory), `wjs-explaining-tv-slang` (vocabulary notebook), `wjs-researching-company`, `wjs-trading-diary`, `wjs-voicedrop-reading-aloud` (TTS synthesizer path), and `wjs-creating-video-book` (book-videos project directory). README detailed sections updated to match.
- **`wjs-voicedrop-creating-motion-book`** — two more art style usage assignments recorded:
  - `earthquake-mechanics` → **kurzgesagt** (2026-11-14, after the previous daily docs refresh)
  - `hanshin-hankyu` → **ghibli** (2026-11-15)

## [2026-11-14]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — art style usage recorded: `yuexiang` → **kurzgesagt**.

## [2026-11-13]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — four art style usage assignments recorded (two on 2026-11-12 after the daily refresh, two on 2026-11-13):
  - `europes-church-machine` → **banknote** (2026-11-12 18:07 UTC)
  - `marx-investment-memos` → **banknote** (2026-11-12 20:51 UTC)
  - `app-store-sells-for-you` → **kurzgesagt** (2026-11-13 11:18 UTC)
  - `us-treasury-machine` → **banknote** (2026-11-13 15:31 UTC)

## [2026-11-12]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — four art style usage assignments recorded (one on 2026-11-11, three on 2026-11-12):
  - `anxious-dad` → **flat2026** (2026-11-11)
  - `tcm-analysis` → **kurzgesagt** (2026-11-12)
  - `decision-rights` → **greek** (2026-11-12) — first production use of the Greek black-figure pottery style (陶土橙底、黑釉剪影＋回纹边框；陶罐/天平/币堆做数据图；适合财经/科技/权力结构/治理/历史制度类叙事)
  - `japan-rail-signs` → **8bit** (2026-11-12)
- **`wjs-voicedrop-creating-motion-book`** — six art style kits (added 2026-11-01, now documented) bring the library to **37 harvested styles**:
  - **`egypt`** (埃及墓室壁画): Egyptian tomb-painting aesthetic — beige-plaster wall, geometric colour-block borders with hieroglyph columns, side-face/front-eye figures; red = logic/pressure, blue = feeling, gold = relationship; suits parenting, family, psychology, governance, and emotionally charged topics with power dynamics.
  - **`gothic`** (哥特泥金手抄本): Gothic illuminated manuscript — vellum ground, gold-leaf embossing, thick ink lines, vermillion/ultramarine/gold palette, red-white capsule pills as the recurring motif; suits medicine, medical history, alchemy, medieval/religious topics, and "trial-by-trial" narratives.
  - **`greek`** (阿提卡黑绘陶器): Attic black-figure pottery — terracotta-orange ground, black-glaze silhouettes, meander borders; jars/scales/coin-stacks as data charts; suits finance/tech, governance structures, historical/institutional topics, prospectus and regulatory material.
  - **`hopper`** (1942 霍珀美国现实主义): Edward Hopper American Realism — hard-light planes in cool cyan-green (backlit) / warm amber (lit), drifting diagonal light slabs; silhouette-only figures; card-table, window, and night-street scenes; suits solitude, investment psychology, risk/probability, personal decision-making.
  - **`matisse`** (马蒂斯《爵士》剪纸): Matisse Jazz cut-paper collage — dual-blue checkerboard, emerald/yellow/red-pink/black-white, scissor-zigzag edges, gouache-brush overlay; black silhouette figures with red headband; suits health/fitness/lifestyle, habit-formation, and body-action light-science topics.
  - **`pop`** (1962 波普/利希滕斯坦): 1962 Pop Art / Lichtenstein comic-strip — thick black outlines, Ben-Day dots, explosion frames, speech/thought bubbles, flipping coin as the recurring motif; silhouette hands only; suits finance, quantitative/statistics, economics, market topics with a fast-paced ironic tone.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry: kit count corrected from 31 → 37; `egypt`, `gothic`, `greek`, `hopper`, `matisse`, `pop` added to the style list.

## [2026-11-10]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — cloud architecture overhauled: books are now made directly on the permanent **Tokyo VPS mb account** (`bash cloud/run_book.sh <slug>`) rather than spinning up and destroying a fresh Vultr machine for each book. The Vultr one-time machine + reaper workflow is decommissioned; leftover processes from an interrupted run are cleaned automatically at the start of the next book. `cloud/mb.mjs`, `cloud/run_book.sh`, `cloud/setup_worker.sh`, and `cloud/cloud-init.sh` updated accordingly; `cloud/reaper.sh` retained for reference but no longer invoked. The change eliminates the accidental deletion of the permanent Tokyo VPS that the Vultr tag-filter bug (`?tag=` being silently ignored) had been causing.
- **`wjs-voicedrop-creating-motion-book`** — art style usage recorded: `cycle` → **kurzgesagt**.

## [2026-11-09]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three art style usage assignments recorded (one late on 2026-11-08, two on 2026-11-09):
  - `good-pillow` → **flat2026** (2026-11-08, after the daily docs refresh)
  - `alkali-metals` → **kurzgesagt** (2026-11-09)
  - `ten-years-alone` → **hopper** (2026-11-09) — first production use of the Edward Hopper American Realism style (硬光块面双版本裁切：背光冷青绿／受光暖琥珀，斜光斑缓移；适合孤独克制的金融与人文叙事)
  - The style kit library remains at **31 harvested styles** (no new kits formally added).

## [2026-11-08]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — four art style usage assignments recorded (two late on 2026-11-07, two on 2026-11-08):
  - `bei-jian-qiao` → **picasso_blue** (2026-11-07 18:39 UTC)
  - `hahaha` → **rubberhose** (2026-11-07 20:09 UTC)
  - `map-or-landmark` → **rickmorty** (2026-11-08 09:27 UTC)
  - `atlassian` → **kurzgesagt** (2026-11-08 13:58 UTC)
  - The style kit library remains at **31 harvested styles** (no new kits added).

## [2026-11-07]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three art style usage assignments recorded from Tokyo VPS production runs:
  - `commanding-heights` → **banknote** (08:23 UTC)
  - `liuxing-zhiban` → **ghibli** (09:50 UTC)
  - `x402` → **banknote** (14:44 UTC)
  - The style kit library remains at **31 harvested styles** (no new kits added today).

## [2026-11-06]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — two new art style kits harvested from the Tokyo VPS, and three style usages recorded:
  - **`munch`** (蒙克表现主义): Edvard Munch Expressionist style — entire frame distorted row-by-row via sinusoidal wave (flowing sky and fjord), thick ink flat-colour outlines on props, faceless silhouette characters; warm orange-red sky for high-tension scenes, cool blue-night for stillness or departure. Fits biography, psychology, mystery/thriller, and emotionally intense narratives — human psychology under pressure, loneliness, life low-points and turning-points. *(born from 《工程师造的诡计》 `higashino-keigo-engineering-mystery`, harvested 2026-11-05)*
  - **`vaporwave`** (2011 蒸汽波/赛博霓虹): 2011 vaporwave / cyber-neon aesthetic — deep-purple night sky, sliced sunset, wireframe mountain, palm-tree silhouettes, cyan perspective grid; all glowing objects rendered as neon tubes (thick glow + white core); Windows 95 dialog as "system narrator"; the invisible track (magenta double-rail neon groove) carries objects along it; people/hands drawn as deep-purple-fill + cyan-neon-outline line art, no faces. Mouse cursor, marching-ants selection box, and "selected / unselected" tags express "choices set in advance". *(born from 《你以为是你在选》 `who-decides`, harvested 2026-11-06)*
  - **Art style assignments recorded** (2026-11-05/06): `shaoqian` → banknote, `higashino-keigo-engineering-mystery` → munch, `weight-care-lifecycle` → flat2026. The kit library now totals **31 harvested styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`, `shadowpuppet`, `vangogh`, `shinkai`, `impression`, `cubism`, `roman`, `klimt`, `renaissance`, `nouveau`, `picasso_blue`, `cave`, `rubberhose`, `seurat`, `dunhuang`, `dali`, `monet`, `munch`, `vaporwave`.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the full 31-kit art style library (`munch` and `vaporwave` added; updates the 2026-11-05 count of 29 → 31).


## [2026-11-05]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — one new art style kit harvested from the Tokyo VPS, and one style usage recorded:
  - **`monet`** (莫奈印象派): Claude Monet–inspired Impressionist style — cached horizontal short-stroke sky/sea/rock/shore layers with warm-cool contrast, no black in shadows, per-frame shimmering water-glint animation; information displayed on clean cream-white card layers; figures rendered as silhouettes only (no faces). Fits geography and geopolitical history, ocean/coast/harbour/fortress subjects, historically measured narration requiring calm gravitas; single-focus wide scenes (one landmark + water surface + ships); narratives with time-of-day light transitions (dawn–noon–dusk–night). *(born from 《直布罗陀风云录》 `gibraltar`, harvested 2026-11-04)*
  - **Art style assignment recorded** (2026-11-04): `gibraltar` → monet. The kit library now totals **29 harvested styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`, `shadowpuppet`, `vangogh`, `shinkai`, `impression`, `cubism`, `roman`, `klimt`, `renaissance`, `nouveau`, `picasso_blue`, `cave`, `rubberhose`, `seurat`, `dunhuang`, `dali`, `monet`.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the full 29-kit art style library (`monet` added; corrects the 2026-11-04 count of 28 → 29).


## [2026-11-04]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three new art style kits harvested from the Tokyo VPS, plus five art style assignments recorded (two from late 2026-11-03, three from 2026-11-04):
  - **`seurat`** (修拉点彩): Georges Seurat Pointillist style — warm paper background, fixed hexagonal grid of equal-size color dots using a 21-color pure palette for visual mixing; all text rendered as opaque plates above the dot layer; faceless block-figure characters. Fits education, cognition, and humanist essays with low data density; not suitable for dense tables or precise charts. *(born from `bloom-judgment`, harvested 2026-11-03)*
  - **`dunhuang`** (敦煌壁画·盛唐): Tang-dynasty Dunhuang mural aesthetic — earth-red crackled ground, iron-wire dark-brown outlines, mineral stone-blue / stone-green / ochre / gold pigments; price curves drawn as layered mountain silhouettes, data points hung on lotus pedestals, numbers on banner cards. Fits finance and market analysis, Silk Road and Eastern history, data narratives that need restraint and texture. *(born from `intc-2026-10`, harvested 2026-11-04)*
  - **`dali`** (达利超现实): Salvador Dalí–inspired surrealism — deep-blue-to-warm-gold sky with a fixed 48 % horizon, glass sea, sandy ground; gradient volume shading without outlines, long affine shadows, bent and dripping forms; a red horseshoe magnet as the through-line prop; data displayed on sandy-board charts. Fits investment / supply-chain / commodity narratives and books that carry one metaphor-object across all chapters. *(born from `rare-earth-investing`, harvested 2026-11-04)*
  - **Art style assignments recorded** (2026-11-03/04): `intel-crash` → 8bit, `bloom-judgment` → seurat, `intc-2026-10` → dunhuang, `rare-earth-investing` → dali, `shoucuo-llm` → bauhaus. The kit library now totals **28 harvested styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`, `shadowpuppet`, `vangogh`, `shinkai`, `impression`, `cubism`, `roman`, `klimt`, `renaissance`, `nouveau`, `picasso_blue`, `cave`, `rubberhose`, `seurat`, `dunhuang`, `dali`.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the full 28-kit art style library (`seurat`, `dunhuang`, `dali` added; corrects the 2026-11-03 count of 25 → 28).


## [2026-11-03]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — six art style kits newly documented (two overlooked in the 2026-11-02 refresh + four harvested since then), all from Tokyo VPS production book runs:
  - **`klimt`** (克里姆特金叶): Gustav Klimt–inspired golden-leaf decorative style. Applied to `hotel-iot-jv`. *(harvested 2026-11-01, missed in prior refresh)*
  - **`renaissance`** (文艺复兴古典): Renaissance classical painting aesthetic. Applied to `anfulu-fall`. *(harvested 2026-11-01, missed in prior refresh)*
  - **`nouveau`** (新艺术运动): Art Nouveau organic-curve style kit added to the library. Applied to `neocloud`.
  - **`picasso_blue`** (毕加索蓝色时期): Picasso Blue Period–inspired style kit added to the library. (`who-decides` was produced using the existing `flat2026` style in the same run.)
  - **`cave`** (洞穴壁画): Cave-painting aesthetic style kit added to the library. Applied to `weight-of-the-world` and `dalio-trading-machine`.
  - **`rubberhose`** (1920s 橡皮管动画): 1920s rubber-hose animation aesthetic style kit added to the library. Applied to `ai-kuihua`.
  - **Art style assignments recorded** (2026-11-01/02/03): `hotel-iot-jv` → klimt, `anfulu-fall` → renaissance, `neocloud` → nouveau, `who-decides` → flat2026, `weight-of-the-world` → cave, `dalio-trading-machine` → cave, `ai-kuihua` → rubberhose. The kit library now totals **25 styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`, `shadowpuppet`, `vangogh`, `shinkai`, `impression`, `cubism`, `roman`, `klimt`, `renaissance`, `nouveau`, `picasso_blue`, `cave`, `rubberhose`.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the full 25-kit art style library (`klimt`, `renaissance`, `nouveau`, `picasso_blue`, `cave`, `rubberhose` added; corrects the 2026-11-02 count of 19 → actual 25).


## [2026-11-02]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — one new art style kit harvested from the Tokyo VPS, and one style usage recorded:
  - **`roman`** (罗马古典画风): new art style kit added to the library from a production run; applied to `no-progress-axiom`.
  - **Art style assignment recorded** (2026-11-02): `coursera-fall` → pop. The kit library now totals **19 styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`, `shadowpuppet`, `vangogh`, `shinkai`, `impression`, `cubism`, `roman`.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the 19-kit art style library (`roman` added).

## [2026-11-01]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — five new art style kits harvested from the Tokyo VPS, each born from a production book run:
  - **`shadowpuppet`** (中国皮影): Chinese shadow-puppet theatre aesthetic — translucent cloth screen with lantern backlight, carved leather puppets with rivet joints, three screen-tone rotations (day warm cream / dusk rose / night cool blue). Stick to thought-and-humanities topics, Chinese history, and parable-style storytelling; avoid dense data charts and hard-science mechanism. Applied to `awe-before-knowledge`.
  - **`vangogh`** (后印象派·梵高笔触): Post-Impressionist Van Gogh style — cobalt-blue swirling night sky, warm lantern-yellow and ochre-gold, terracotta floor, deep-indigo outlines, short-stroke fill throughout. One-table-one-lamp-one-person static-observation narrative; suits loneliness, persistence, night-time introspection, literary biography. Applied to `stay-at-the-table` (《留在牌桌上》).
  - **`shinkai`** (新海诚光影): Makoto Shinkai–inspired sky and light — cumulonimbus clouds, Tyndall light shafts, cel-shaded hands holding promissory notes, pale-paper chart cards on a dark-indigo data stage. Fits finance / bonds / investment, economic narrative, books needing a recurring prop (IOUs / tickets / notes) across chapters. Applied to `zhaiquan` (《债券到底怎么投》).
  - **`impression`** (印象派·莫奈): Monet Impressionist pointillism — teal-sea short-stroke base, warm orange sunrise, cream-white paper cards for data, whale as through-line character; animated via light patches / water ripples / tail-wag / spout rather than moving positions. Fits financial-tool and market-narrative books (big money, order flow, dark pools, options); gentle, poetic, non-intimidating. Applied to `unusual-whales`.
  - **`cubism`** (分析立体主义): Analytic Cubism — rice-beige paper ground, semi-transparent ochre-gold and steel-grey-blue facets, Braque-style small brushstrokes, dark-brown thick outlines, warning-red strictly for downward numbers and conclusions (<5% area). Fits enterprise-software / earnings / valuation, business-model teardowns, "one whole broken into fragments" narratives. Applied to `servicenow-ai-repricing`.
  - **Art style assignments recorded** (2026-11-01): `stay-at-the-table` → vangogh, `zhaiquan` → shinkai, `unusual-whales` → impression, `servicenow-ai-repricing` → cubism. (Also: `awe-before-knowledge` → shadowpuppet, recorded 2026-10-31.) The kit library now totals **18 styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`, `shadowpuppet`, `vangogh`, `shinkai`, `impression`, `cubism`.
- **`wjs-voicedrop-creating-motion-book`** — HTML player template (`player/template.html`) updated twice (2026-11-01): minor refinements to the in-browser playback experience.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the full 18-kit art style library (shadowpuppet, vangogh, shinkai, impression, and cubism added).

## [2026-10-31]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — three new art style kits harvested from the Tokyo VPS, each born from a production book run:
  - **`haring`** (凯斯·哈林温暖安静版): Keith Haring–inspired flat street scenes with faceless stick figures (stand/walk/look/crouch/point/sit/write/wave/reach), bold black outlines on a warm cream ground, small accent colour fills, and a Japanese street-scene component set (house, noren, lantern, vending machine, cat). Fits human-interest urban and lifestyle storytelling. Applied to `japan-slow-streets`.
  - **`raytrace`** (早期光追 CGI): early 1990s ray-traced CGI aesthetic — near-black deep-charcoal sky, perspective checkerboard ground with reflections, chrome-and-plastic gear/sphere/slab/funnel primitives, cold-rational palette (red = mutation, teal = selection, gold = replication). Fits mechanism, system, process, and evolutionary/knowledge-growth topics. Applied to `knowledge-evolution`.
  - **`ghibli`** (吉卜力水彩纸偶): Studio Ghibli–inspired watercolour wash backgrounds with cel-shaded crescent-shadow paper-puppet characters; a living room with a ring of chairs as the recurring motif; cool grey-blue paper for solemn chapters. Fits gentle humanist narrative, institutions, and international relations. Applied to `united-nations`.
  - **Art style assignments recorded** (2026-10-31): `japan-slow-streets` → haring, `knowledge-evolution` → raytrace, `united-nations` → ghibli. The kit library now totals **13 styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`, `haring`, `raytrace`, `ghibli`.

### Changed (docs)

- **README** — updated `wjs-voicedrop-creating-motion-book` entry to reflect the full 13-kit art style library (haring, raytrace, and ghibli added).


## [2026-10-30]

### Added

- **`wjs-researching-company`** — new skill: researches a listed company end-to-end and turns it into a VoiceDrop book. Three parallel data-collection agents (Unusual Whales for price/options/flow/shorts/insiders/news, ZeroHedge for coverage and sell-side commentary, and a fundamentals/news agent for earnings, guidance, and events), plus a local Futu OpenD snapshot for real-time quotes and options chains. A three-round bull-vs-bear debate follows: independent bull and bear agents each see only the other's finished arguments (not their reasoning), then an independent judge agent delivers a verdict with a four-window prediction table (1 week / 1 month / 3 months / 12 months — direction, price range, probability, confidence, and a falsification signal for each). The judge's predictions are appended to a local `predictions.tsv` for future calibration. The book is then written as a 6-chapter 科普 essay (chapter 1: what happened today; 2: company history and business; 3: market votes with money; 4: the bull case; 5: the bear case; 6: verdict — up or down, how sure, why) and published straight to `voicedrop.cn/books` via `build.mjs` — the text is exactly what the skill wrote; the cloud AI rewrite path (`write_book` MCP) is explicitly not used. Triggers: `研究一下 INTC` / `研究清楚这家公司` / `多空辩论` / `做一本公司研究书` / `/wjs-researching-company <ticker>`.

### Changed

- **`wjs-voicedrop-creating-motion-book`** — two new art style kits and `run_book.sh` engine-routing improvements:
  - **2 new art style kits**: `bauhaus` (Bauhaus-school geometric constructivism — primary colours, bold typography, flat shapes) and `kirby` (Jack Kirby–inspired comic-book energy: thick ink outlines, dynamic Kirby krackle, bold panel composition). Each ships as `lib.js` + `kit.json` and was harvested back from the Tokyo VPS into the repo.
  - **Art style assignments recorded** (2026-10-30): `home-inventory` → bauhaus, `market-oracle` → kirby. The kit library now totals **10 styles**: `kurzgesagt`, `banknote`, `flat2026`, `8bit`, `constructivism`, `ink`, `kusama`, `rickmorty`, `bauhaus`, `kirby`.
  - **`cloud/run_book.sh` improvements** (several commits): refined headless-session resume logic and lease-request handling for the Tokyo VPS one-shot render path.
- **`wjs-trading-diary`** — SKILL.md fully fleshed out (previously a stub); now documents all three operating modes (pre-trade, post-trade/account check, post-loss reflection), the append-only log discipline with `git diff --numstat` verification, the Futu OpenD API query path for fills and fees, the σ-based portfolio drift check, and the LESSONS.md rule format. Marketplace entry updated to reflect the full trigger list.

### Changed (docs)

- **README** — added `wjs-researching-company` to the skills summary table and as a new subsection in section 8 "项目体检 / 反思 / 自我维护"; updated the `wjs-voicedrop-creating-motion-book` entry to reflect the full 10-kit art style library (bauhaus and kirby added).

## [2026-10-29]

### Added

- **`wjs-trading-diary`** — new skill: a personal investment trading diary for 王建硕. Three modes — pre-trade (reads back past LESSONS.md entries and the portfolio's iron rules, calling out any violation; only proceeds after the trader explicitly confirms with a reason), post-trade / account check (pulls fills and fees from the Futu OpenD API at `127.0.0.1:11111` when available; falls back to screenshot extraction; reconciles plan vs. fill, explains portfolio drift in σ terms, and checks whether the core position has deviated ≥ 5 percentage points from target), and post-loss reflection (runs `wjs-eating-and-growing`'s five steps, then distils the outcome into a single numbered investment rule). Two append-only log files: `LOG.md` (facts: date, ticker, shares, price, fee, rationale, mood) and `LESSONS.md` (one rule per L-NNN entry). The append-only constraint is strict: after every write the skill verifies `git diff --numstat` shows zero deleted lines. Private amounts and positions are written only to the local memory repo and never to this public SKILL.md. Triggers: `下单前` / `下单后` / `成交了` / `账户体检` / `亏了` / `赚了` / `投资复盘` / `记一笔投资` / `交易日记` / `/wjs-trading-diary`.

### Changed

- **`wjs-voicedrop-creating-motion-book`** — five new art style kits and engine-router improvements:
  - **5 new art style kits**: `8bit` (pixel-art / retro gaming aesthetic), `constructivism` (Soviet constructivist poster design — bold geometry, limited palette, strong typography), `ink` (Chinese ink-wash painting, bundled with NotoSerifSC-Black and NotoSerifSC-Regular woff fonts), `kusama` (Yayoi Kusama–inspired dot-pattern and vivid colour fields), `rickmorty` (Rick and Morty cartoon style). Each kit ships as `lib.js` + `kit.json`.
  - **Art style assignments recorded** (2026-10-28/29): `dudu-koala-quarrel` → flat2026, `comfort` → rickmorty, `attention-body` → kusama, `girl-talk-boy-talk` → constructivism, `russia-two-wars` → constructivism, `inside-terminal` → 8bit, `msft-goog-earnings` → ink.
  - **Engine-router update** (`cloud/run_book.sh`): the lease request now lists both `claude` and `kimi` as accepted engines; the lease response now carries the assigned engine name and earliest-resume ETA; `lease_done()` reports the actual engine used (`$ENG`) rather than hard-coding `"claude"`.

## [2026-10-28]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — art style library significantly expanded; HTML delivery optimised:
  - **6 new art style kits**: `egypt`, `gothic`, `greek`, `hopper`, `matisse`, `pop` — each a self-contained Canvas animation library (`lib.js` + `kit.json`) that can be scored and selected alongside the existing `kurzgesagt` and `banknote` kits. Style fit-gap scoring works the same way; the new kits widen the palette for books whose aesthetic doesn't suit the two originals.
  - **Art style usage log**: new `kits/USAGE.tsv` records which style each book was assigned (date, slug, kit name), making it easy to spot kit distribution and avoid over-using any one style.
  - **HTML build optimisation** (step 9): `build_html.mjs` now automatically runs a new `scripts/optimize_html.mjs` at the end of every build. It bundles all JS into a single file, trims the icon font to only the glyphs used in the book (output as woff2), and injects `<link rel="preload">` headers — reducing cold-start load time from 10 s+ to the 3 s range.
  - **Player republish script**: new `scripts/republish_player.mjs <slug>` lets you push a refreshed `player/template.html` (or updated bundle/fonts) to an already-published book without re-rendering any animation frames — only the entry page, JS bundle, and font files are replaced.
  - **Player template rework**: `player/template.html` revised to match the new optimised build pipeline.
  - **Production art style assignments recorded** (2026-10-27/28): `innovative-drugs` → gothic, `quant-fund` → pop, `ruozhe-siwei` → hopper, `spacex-s1` → greek, `parent-child-meaning` → egypt, `run-long` → matisse, `acupuncture` → flat2026.

## [2026-10-27]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — subtitle generation improvements in `narrate.mjs` (several commits, iterative refinement):
  - **Subtitle text source**: subtitles now use the audiobook original reading text (`<stem>.txt`) as their source, with ASR providing only sentence-level timestamps. When the source text cannot be reliably aligned to the audio, the skill falls back to the ASR-transcribed text. This produces subtitle lines that match the actual 听书 script rather than the noisier ASR output.
  - **Punctuation handling rule** (final after several iterations): unpaired punctuation (full-width and half-width — `。、！？…—` etc.) is replaced with a space; paired quotes and brackets (`「」『』""''()`) are kept as-is; no punctuation is left at a line ending (except closing `」` / `』`); opening quotes, opening brackets, and arrows are pushed to the start of the next line rather than left stranded at the end of the previous one.

## [2026-10-26]

### Changed

- **`wjs-voicedrop-creating-motion-book`** — MP4 rendering improvements and online gateway updates following the first full production run:
  - **Auto cover title card**: `render_chunks.mjs` now automatically invokes the new `add_cover.mjs` script after render completes, prepending a 1-second book-cover title frame to the full-book MP4 and embedding it as cover thumbnail metadata. Pass `--no-cover` to skip; the script is idempotent (won't double-add).
  - **Per-chapter MP4 splits**: new `split_chapters.mjs` script splits the finished full-book MP4 into individual chapter files under `成片/分章/NN_章名.mp4`, reusing already-rendered segment video and re-cutting the audiobook audio track — no re-render needed. Chapter splits omit the cover title card by default; pass `--cover` to include it.
  - **Online gateway limits raised**: concurrent builds raised from 1 to 2, daily cap from 2 to 5 per 24 hours, now configurable via `VIDEO_MAX_CONCURRENT` / `VIDEO_MAX_PER_DAY` environment variables in `/opt/claude-agent/.env` (code built-in defaults remain 1 / 2 until the new config is deployed).
  - **Kit and reference updates**: `kits/kurzgesagt/lib.js` and `kits/banknote/lib.js` refined; `references/踩坑.md` updated with production lessons from the 2026-10-25 first full VPS run.

## [2026-10-25]

### Added

- **`wjs-voicedrop-creating-motion-book`** — new skill (renamed and significantly expanded from `wjs-creating-motion-book`): turns a whole VoiceDrop 书架 book into a chaptered explainer animation. Narration comes directly from the book's own audiobook mp3 (书架「听本章」) — no new TTS spending, no new script writing; ASR provides the sentence-level timestamps that drive every scene cut. Default output is a vertical 1080×1920@30 (视频号 9:16) HTML player; MP4 rendering is optional and macOS-only. The 10-step pipeline covers: fetching book metadata and chapter list from VoiceDrop MCP → art-style selection (scoring candidates on 7 dimensions, reusing kit library `kurzgesagt` / `banknote` where fit-gap ≤ 2) → project scaffolding (`new_book.mjs`) → audiobook fetch + ASR (`narrate.mjs`) → parallel chapter animation agents → final assembly (`assemble.mjs`) → mandatory smoke check (`smoke.mjs`, zero-pixel, ~15s on Mac / ~2 min on VPS) → review agent → QA (`qa_batches.mjs`, `framing_sheet.mjs`) → HTML build (`build_html.mjs`) and optional MP4 chunked render (`render_chunks.mjs`). Headless cloud path: `bash cloud/run_book.sh <slug>` spins up a Tokyo Vultr `vhp-8c-16gb-amd` ($0.132/hr), runs the full pipeline via `claude -p`, publishes to `voicedrop.cn/books/<slug>/video/`, then destroys the machine (a `reaper.sh` cron force-destroys any motion-book machine open > 6 hours). A public web entry point (`lab.jianshuo.dev/api/video-book?slug=`) auto-triggers on first visit and returns status on subsequent checks; bookshelf gate limits to one concurrent build and at most 2 per day. The `--continue` recovery path lets a resumed session pick up half-finished work on a new machine. Key constraint for headless mode: sub-agents must all be launched in the same message as foreground agents (no background agents, no "wait for notification" turns) — `claude -p` kills the process on turn end.

### Removed

- **`wjs-creating-motion-book`** — deleted; the skill has been renamed to `wjs-voicedrop-creating-motion-book` (see Added above) and the marketplace entry updated accordingly.

### Changed

- **README** — added `wjs-voicedrop-creating-motion-book` to the skills summary table and as a new subsection at the end of section 2 "Article to Video"; removed the deleted `wjs-creating-motion-book` entry.

## [2026-10-15]

### Added

- **`wjs-fetching-movie`** — new skill: turns a movie list into Relisten-ready HEVC mp4 files filed under `~/Movies/Relisten/`. For each film the skill confirms the IMDb identity, finds a legal source (in order: a DRM-free file the user already owns on this Mac → Internet Archive public-domain / openly-licensed copies → official free full-length uploads on YouTube/similar platforms via `yt-dlp`), fetches English and Chinese subtitles (first from the source itself, then OpenSubtitles hash-matched, then Whisper-transcribed + translated as a fallback), and repackages with `hevc_videotoolbox` (`-q:v 55`, `hvc1` tag, AAC 128k stereo downmix, `+faststart`) targeting ~1–2 GB per 90-minute film. Two embedded subtitle tracks are labelled `eng`/English (default) and `chi`/中文 so Relisten can display them. An automatic QA pass (`ffprobe` track-language check + 3-point subtitle/audio alignment spot-check) runs before delivery. Companion scripts: `ia_search.py` (Internet Archive discovery), `opensubs.py` (OpenSubtitles API with moviehash precision), `pack.sh` (encode + mux). Hard-coded legal boundary: torrents, magnet links, link-aggregator sites, and DRM-bypass (Apple TV / Netflix purchases) are explicitly off-limits; if no legal downloadable source exists the skill reports why and suggests legitimate purchase/rip paths. Triggers: `找电影` / `下载这几部电影` / `给 relisten 准备片子` / `电影列表` / `/wjs-fetching-movie`.
- **README** — added `wjs-fetching-movie` to the skills summary table and as a new subsection under section 7 "英语教学 / English Teaching".

## [2026-10-12]

### Added

- **`wjs-explaining-tv-slang`** — new skill: explains American/British TV show lines, catchphrases, idioms, and slang in a way that goes beyond the literal translation — the goal is to understand what the line is *doing* in that moment (teasing, refusing, backing down, being sarcastic). Structured as a 10-section deep-dive per expression: literal vs. actual meaning, etymology / why people say it this way, tone & offensiveness table (formality / offensiveness / emotion / regional/demographic / era), whether and when a non-native speaker can safely use it, natural Chinese equivalents (how a Chinese speaker would say the same thing in the same situation, not word-for-word), example sentences covering different registers with stress/intonation guidance, in-show context analysis, how to respond, near-synonyms/variants/easily-confused words, and pronunciation (contractions, reductions, connected speech). Also includes a **batch/SRT mode**: scans a subtitle file, skips ordinary vocabulary, and outputs each slang term in a compact one-line quick-lookup format with a final summary table. Fact discipline is built in: episode citations require WebSearch verification before stating them; Gen Z / post-2023 internet slang is also checked live before answering. Explanations are always logged to a personal notebook at `~/code/tv-slang/notebook.md` (append-only) for review later; the skill also supports a quiz/review mode that randomly samples notebook entries, presents scene contexts, and reveals answers after the user guesses. Triggers: `美剧口头语` / `台词什么意思` / `这是什么梗` / `这个口头语怎么用` / `what does 'X' mean in this show` / `/wjs-explaining-tv-slang`.
- **README** — added `wjs-explaining-tv-slang` to the skills summary table and as a new subsection in section 7 "英语教学 / English Teaching".

## [2026-08-20]

### Added

- **`wjs-publishing-books-to-x`** — new skill: publishes 王建硕's own VoiceDrop books (`voicedrop.cn/books`) as X/Twitter threads, one book per thread. Filters the community bookshelf down to books authored by 王建硕 or unattributed (early books had no author field) so it never speaks for another community writer; deduplicates against `state/history.jsonl`. Thread structure is a fixed contract: tweet 1 is the hook plus the book cover image (uploaded via `xurl media upload --category tweet_image`), tweets 2…N-2 extract 6–10 concrete points from the book's chapter summaries and body (quotable numbers, metaphors, counter-intuitive claims — never a table of contents), tweet N-1 links the free full read at `voicedrop.cn/books/<slug>/`, and the final tweet describes how the book was actually written in VoiceDrop (seed idea → chapters grow → one-line edits). Per-tweet weight cap ≤280 (Chinese char = 2) buffered to ~120 Chinese chars; no hashtag / emoji / @; links only in the last two tweets. Posts via chained `xurl` `/2/tweets` replies with 5-second sleeps and grep-based id parsing (X returns raw newlines in `text` that `jq` rejects). Failure halts the chain rather than skipping a tweet (would break the reply chain). Includes a launchd daemon (`com.jianshuo.wjs-publishing-books-to-x`) that runs `daily.sh` every day at 10:10 to pick the newest unpublished book, draft via `claude -p`, validate weighted length, and post; `DRY_RUN=1` previews without posting. Multi-book runs are throttled to ≥4-hour spacing to avoid X's flood detection.

## [2026-08-19]

### Changed

- **`wjs-voicedrop`** — updated MCP tool count from 32 to 44, and added a new capability category: 书架读书与写书修书 (bookshelf read / write / edit). The description now reflects the full current surface of voicedrop.cn/mcp.

## [2026-08-17]

### Added

- **`wjs-creating-video-book`** — new skill: turns a book into per-chapter YouTube videos, using VoiceDrop audiobook mp3s as the audio track (no re-synthesis). For each chapter the skill extracts 1–3 core ideas, generates an editorial-illustration image per idea with GPT Image 2, applies a Ken Burns zoom-pan and 1-second crossfade between images, and renders the central ideas as large-text overlays (≤12 characters + one-line caption, Pillow-composited). Output is a 1920×1080 16:9 MP4 per chapter at 30fps. A `style.md` enforces a consistent visual style across all chapters. After upload the full chapter transcript is posted as a pinned YouTube comment thread (one root comment + per-section replies). Includes a copyright check gate — the workflow stops to confirm user rights before publishing full-chapter readings of in-copyright books.

### Changed

- **`wjs-uploading-video`** — operational refinements including documented behaviour of `uvx`-based invocation as the workaround when Homebrew Python upgrades between major versions (3.13→3.14) wipe site-packages; `--dir` vs `--video` flag guidance clarified, and YouTube daily video-upload rate-limit (`429 rateLimitExceeded`) documented as a separate, per-project anti-abuse limit distinct from the API quota unit limit, with reset time (midnight US Pacific).
- **`wjs-converting-text-to-video`** — iterative refinements to the scene design and HyperFrames composition workflow.

## [2026-08-15]

### Changed

- **`wjs-voicedrop-reading-aloud`** — three operational refinements based on hands-on testing: (1) **Voice instruction effectiveness rule** added: the seed-tts-2.0 model responds strongly to dramatic, emotionally exaggerated instructions (crying, whispering, excited shouting, judge-announcing, +50% duration-level changes) but barely responds to subtle stage directions ("语气一沉") or mechanical precision cues ("停顿一秒", "放慢一倍"). Guidance now says to exaggerate rather than understate — "请把声音压到接近耳语，凑近话筒，像说破一个秘密" beats "压低声音"; (2) **Voice table updated to 8 voices**: the default voice for casual speech / sarcasm / inner monologue ("大白话/吐槽/内心 OS") switched from 反卷青年 (male) to 爽快思思 (female, `zh_female_shuangkuaisisi_uranus_bigtts`) so the register contrast with the male narrator is immediately audible; 反卷青年 is kept as a male backup for the same role; (3) **Silent-instruction troubleshooting expanded** from one root cause to three confirmed ones: ① `context_texts`/`section_id` must be nested inside `additions` (JSON string), not placed at the `req_params` top level — the top-level placement is silently ignored; ② when `context_texts` carries multiple entries, only the first takes effect — a global instruction and a per-segment instruction can't be stacked in the same array (the global, listed first, knocks out everything after it); ③ paraphrase wrappers ("按照这个指示朗读：X") dilute effectiveness — direct, literal instructions are strongest.

## [2026-08-14]

### Added

- **`wjs-voicedrop-reading-aloud`** — new skill: turns text (a passage, file, URL, or VoiceDrop article) into an expressive audiobook mp3 using Volcano Engine Doubao seed-tts-2.0 synthesis. The core step is *arranging* a reading script rather than transcribing: different content types (narration, quotes, casual asides) are assigned distinct `_uranus_bigtts` voices, performance cues are embedded as `[action/emotion hints]`, and the script is processed by `tts.py --script` which parses `@voice` section declarations and cue segments into proper `context_texts` API calls (bare API calls read the brackets aloud). The arranged script is shown to the user for approval before synthesis; the finished mp3 is delivered via SendUserFile. Includes a 7-voice tested table, anti-pattern guide (cue density limits, bracket-leakage detection, unsupported voice types), and a QA checklist (afinfo duration check + ASR spot-check).

## [2026-08-07]

### Added

- **`wjs-voicedrop-post-processing`** — new skeleton skill for headless, unattended post-processing of freshly mined VoiceDrop articles. Invoked by a launchd daemon (`com.jianshuo.voicedrop-postprocess`, 5-minute polling interval) via `claude -p` with the article stem as argument. Currently does a minimal health check (body non-empty, title present) and emits `postprocess ok: <stem> — <title>（<N>字）` on success; exits non-zero on failure so the poller retries next round. The write-version-only / no-publish / no-delete / no-community constraints are enforced at the caller level. The post-processing action slot (step 2) is a defined stub, ready to be replaced with cover selection, tagging, quality scoring, or summary generation once the design is settled — the poller requires no changes when that happens.

## [2026-08-02]

### Added

- **`wjs-voicedrop-choosing-cover`** — new skill for deciding whether a VoiceDrop article should get an AI-generated cover image (题图), and if so which style and prompt to use. Works in four steps: (1) check whether existing `[[photo:KEY]]` real photos already serve as cover — AI art is skipped when a relevant real photo exists; (2) pick the image style that matches the article's tone from six options (思辨/概念图, 生活随笔/水彩, 怀旧/胶片油画, 科技/编辑部封面, 幽默/轻插画, 哀伤/素描淡彩); (3) assemble a production-ready prompt locked to VoiceDrop's 2.45:1 / 1568×640 spec with a title of 6–10 characters and an embedded avoid-list; (4) optionally trigger image generation. Outputs a three-line contract (verdict → style → prompt) and contains four built-in red-flag checks (repeat style, real-photo override, wrong spec, mismatch tone) that force a redo rather than silently producing a wrong cover.

## [2026-07-30]

### Fixed

- **`wjs-voicedrop`** (SKILL.md) — applied the final code-level correction to the step-2 login example: the inline `call()` snippet now passes `"verify_code": "7391"` (not `"code"`) alongside `"pairing"`. The conceptual fix was described in the 2026-07-23 entry; the 2026-07-24 commit landed it in the actual code block inside SKILL.md.

## [2026-07-23]

### Fixed

- **`wjs-publishing-wechat`** (`scripts/upload-draft.sh`) — added `--json` flag to the `md2wechat create_draft` call. Newer versions of `md2wechat` no longer emit parseable JSON by default, so the script was aborting (via `set -e`) *after* the draft had already been created on WeChat's servers — producing duplicate drafts on every re-run. With `--json`, the structured `{success, data, …}` envelope is always returned and `media_id` is correctly written back to `publish.json`.
- **`wjs-voicedrop`** — corrected the login step-2 parameter name from `code` to `verify_code` in both the quick-reference code example and the full curl-based invocation snippet. The 6-digit hex `code` belongs exclusively to step 1; step 2 takes `verify_code` (the 4-digit number shown on the phone) plus `pairing` (the handle returned by step 1). Using `code` in step 2 caused a confusing parameter collision with step 1.

## [2026-07-14]

### Changed

- **`wjs-voicedrop`** — major architecture pivot: the skill is now a **thin MCP gateway** rather than a self-contained HTTP API toolkit. All VoiceDrop capabilities (articles, style, mining, community, compute, sharing, etc.) have moved into the VoiceDrop MCP server at `voicedrop.cn/mcp` (32 tools); this skill's only job is to broker the login that connects Claude Code to that MCP. The built-in `vd-login.mjs` Node script was removed — login is now handled via the MCP's own `login` tool using the same two-step 6+4 handshake (6-hex code → phone shows 4-digit code → done). When the MCP tools (`list_articles`, `read_style`, `community_feed`, `credit_balance`, etc.) are already present in the session, the skill instructs Claude to skip the SKILL.md entirely and use them directly. Trigger words narrowed to: `voicedrop` / `voicedrop 登录` / `接 voicedrop mcp` / `voicedrop token` / `/wjs-voicedrop`.
- **README** — updated `wjs-voicedrop` skills-table entry and dedicated section to reflect the MCP-gateway architecture; removed the API-toolkit bullet list and replaced it with a concise three-point explanation of when to skip the skill vs. how to log in.

## [2026-07-13]

### Changed

- **`wjs-voicedrop`** — audio listing switched to a dedicated fast endpoint: `GET /files/api/recordings` is now the recommended way to list voice recordings (~0.5 s, index-direct, same data source as the app's "My Recordings" view), returning per-recording status fields (`hasArticles`, `isEmpty`, `blocked`, `hasTags`). The old generic `GET /files/api/list` filtered to `VoiceDrop-*.m4a` (~2.5 s full scan) is kept as a fallback for when other file types need to be browsed at the same time.

## [2026-07-05]

### Changed

- **`wjs-voicedrop`** — full server API sync (16 commits) expanding the toolkit with four new resource categories and a set of admin endpoints:
  - **文风语料（偷师）**: three new endpoints — `POST /files/api/style/collect` (add a sample article to the style corpus), `GET /files/api/style/dataset` (list corpus metadata: item count and total chars, no full text), `DELETE /files/api/style/dataset` (wipe the corpus). Corpus items live under `<scope>style/<id>.json`.
  - **服务端蒸馏** (`POST /agent/style/extract`): distills the accumulated corpus into a new versioned `CLAUDE.json` style entry in the background; also auto-generates a「你的写作风格」intro article. Requires a minimum corpus size (`totalChars` ≥ `min`); accepts `clearAfter: true` to wipe corpus after success. Errors: `400 insufficient-corpus` / `400 empty-dataset` / `500 distill-failed`.
  - **单篇重挖** (`POST /agent/restyle`): re-mines a single recording with a specific style version (`styleV` defaults to current head). Runs synchronously and returns the restyle result; `422` on failure, `400 bad-request` on bad params.
  - **社区** (Community feed): full set of endpoints — info-feed (`GET /files/api/community/list`), read a post with full body + photos + author (`GET .../get/<shareId>`), reply list (`GET .../replies/<shareId>`), share an article (`POST .../share/articles/<stem>.json`, optionally with `replyTo`), check if already shared (`GET .../shared/articles/<stem>.json`), unshare (`POST .../unshare/<shareId>`), report (`POST .../report/<shareId>`). Share and unshare require an Apple login session (`403 needs_apple_signin` otherwise); read operations accept any valid token. Shares are live pointers — editing the source article updates the community post instantly.
  - **Apple 登录** (`POST /files/api/auth/apple`): exchanges a Sign in with Apple `identityToken` for a session token scoped to `users/<sub>/`; required for all community write operations.
  - **Admin 专用端点**: documented a set of `FILES_TOKEN`-gated admin-only endpoints: per-user article/style read-write, community report queue and moderation (`resolve` with `remove`/`restore`), compute grant (single and batch, with optional expiry or `all:true`), full account balance list, LLM/mine log viewers, Anthropic health probe (direct vs ENAM relay), manual StatusHub push, prompt registry for mining prompt tuning, and the paint callback endpoint.
- **README** — updated `wjs-voicedrop` skills-table entry and dedicated section to reflect style corpus/偷师, server-side extraction, single-article restyle, community feed, Apple login, and admin endpoint additions; added `偷师` / `重新挖` / `voicedrop 社区` to the trigger-word list.

## [2026-07-04]

### Changed

- **`wjs-voicedrop`** — the articles list API (`GET /files/api/articles`) now returns an optional `tags` field per article: an array of tags written by the `tag_article` voice tool, removable by including `remove: true`. The field is absent when no tags exist.

## [2026-07-01]

### Changed

- **`wjs-distilling-style`** — added a default "one-shot" shortcut for everyday use: `references/oneshot-prompts.md` ships two standalone copy-paste prompts (Prompt A: Style Card + article → rewrite; Prompt B: samples → Style Card) that bundle the full 9-axis fingerprint, fact-skeleton discipline, and all 6 AI-tell countermeasures into a single call, replacing the multi-round judge blind-test loop with one inline self-check. The full judge-subagent + Turing blind-test pipeline is still there for production-grade or batch validation — the new guidance is "default to the one-shot; escalate to the full loop only when hard validation is needed."
- **README** — updated `wjs-distilling-style` skills-table entry and dedicated section to reflect the new lightweight default mode and clarify that the judge blind-test is for deep-validation only.

## [2026-06-30]

### Added

- **`wjs-evaling-voicedrop-prompts`** — new skill: evaluates whether a change to VoiceDrop's mining system prompt (`MINE_SYSTEM` in `agent/src/prompts/mine.js`) is actually better than the live version. Runs a local eval harness against a golden fixture set, dispatches blind pairwise judge subagents (A/B order randomised — half the fixtures put the candidate as A, half as B — using a different model family than the generator to eliminate position bias), aggregates a win-rate verdict, and promotes the candidate only when win-rate ≥ 70%, no deterministic regressions, and the user explicitly approves. Ships `references/judge-rubric.md` covering five scoring dimensions: structural completeness, 王建硕 voice fidelity, fact-skeleton preservation, sentence rhythm, and paragraph density. Triggers: `评估 prompt` / `挖矿 prompt 改好了吗` / `eval prompt` / `比一比两版 prompt` / `/wjs-evaling-voicedrop-prompts`.
- **README** — added `wjs-evaling-voicedrop-prompts` to the skills summary table and as a new subsection in section 1 "公众号 / WeChat".

### Changed

- **`wjs-voicedrop`** — expanded trigger surface: `vd`, `voicedrop`, and `口述` are now recognised as broad entry-point aliases for any VoiceDrop-related operation (recordings, articles, style, photos, mining, compute), in addition to the existing specific command triggers.

## [2026-06-29]

### Changed

- **`wjs-voicedrop`** — major expansion from a two-task companion (list articles + distill style) into a **full VoiceDrop API toolkit** covering all account resources with versioned CRUD:
  - **Authentication**: ships a built-in `vd-login.mjs` (Node ≥ 20, zero dependencies) implementing the 6+4 phone-device pairing protocol — the skill can now log itself in without any other tool. Also accepts an App-copied anon token.
  - **Articles**: list / read full body / write (versioned — every PUT appends a new version, HEAD advances) / version history / undo-redo (`PATCH /head`) / delete (including `.srt`, `.empty`, `.blocked` sidecar files).
  - **Style (`/files/api/style`)**: storage upgraded to versioned `CLAUDE.json` (schema-3, same history/undo/rollback system as articles). The old `download/upload CLAUDE.md` pattern is retired; `PUT /files/api/style` is now the single write path, with full `PATCH /style/head` rollback support. Style is automatically injected into the miner's system prompt on next mining run.
  - **Photos**: list (via `GET /list` filtered to `photos/`), upload, private download, and public (no-token) download via `/files/api/photo/<full-R2-key>`.
  - **Audio recordings**: list (via `GET /list` filtered to `VoiceDrop-*.m4a`, sorted by `uploaded` time — not filename, which is an unreliable clock), download.
  - **Operations**: mine trigger (Worker `POST /agent/mine/trigger`, or Pages fallback), compute-credit balance, ledger, public share link generation, WeChat draft posting.
  - **Full interface quick-reference table** added covering every resource and operation.
  - **Distill workflow** updated: sample material now taken from `articles[*].body` (finished Markdown prose) via the articles API; style written via versioned `PUT /files/api/style` rather than raw file upload.
- **README** — updated `wjs-voicedrop` skills-table entry and dedicated section to reflect the full API toolkit scope, new auth flow, and expanded resource coverage.

## [2026-06-25]

### Changed

- **`wjs-voicedrop`** — `list` mode redesigned: instead of listing raw R2 files grouped by type (pending recordings / processed articles / empty/silent files / style settings), it now calls the dedicated articles API (`jianshuo.dev/files/api/articles`) to surface completed articles with their title, stem, version number, and section count — ordered newest-first. The old file-browser view is replaced by an article-centric view. The `distill` mode now reads `articles[*].body` (finished Markdown prose) from the same articles API rather than raw transcripts when selecting sample material for style fingerprinting. New trigger phrase added: `voicedrop 文章`.
- **README** — updated `wjs-voicedrop` table entry and dedicated skill section to reflect the articles-API-based list mode and the new `voicedrop 文章` trigger phrase.

## [2026-06-21]

### Added

- **`wjs-voicedrop`** — new SKILL.md formalizing two companion tasks for the VoiceDrop iOS app: **list** (pulls all files from the R2 inbox at `jianshuo.dev/files` and groups them by type — pending recordings, processed articles, empty/silent files, style settings) and **distill** (extracts a compact writing-style rule set from sample articles in a format ready to paste into VoiceDrop's "Settings → Writing Style" field, with optional one-command upload via the Files API). Auth is a bearer token from the VoiceDrop app (Settings → Access Token) or `FILES_TOKEN` from `~/code/.env` for the admin. Triggers: `voicedrop list` / `列出 VoiceDrop 文件` / `voicedrop distill` / `蒸馏 VoiceDrop 文风` / `/wjs-voicedrop`.
- **README** — added `wjs-voicedrop` to the skills summary table and as a new subsection in section 1 "公众号 / WeChat".

### Changed

- **`wjs-distilling-style`** — three significant additions: (1) **Card form guidance** — the 9-axis fingerprint should expand into ~30–45 fine-grained actionable dimensions grouped in a table (sentence rhythm / punctuation / paragraph / vocabulary / tone / argument / metaphor / opening / closing / anchor discipline / red lines); anchoring examples stay in the distillation process but are kept brief in the final card so they're not misread as formulas; (2) **Turing blind-test protocol** — a second validation layer beyond the similarity judge: mix AI rewrites with real samples, have a fresh, different-model judge blindly classify each as "real" or "AI-written", aiming for ≤50% accuracy (guessing level); full procedure in `references/turing-blindtest.md`; 6 most common AI tell-signs and their counters in `references/ai-tells.md`; these 6 counter-measures should be embedded in every Style Card; (3) **Honest ceiling disclaimer** — for balanced test sets the floor is ~50%; single articles can fool even sharp judges (especially plain observation/narrative pieces); the skill's strongest use case is rewriting the author's own real material, not generating synthetic corpora.
- **`wjs-publishing-wechat`** — red highlight color standardized to pure `#ff0000` (was `#c0392b`); inline code style simplified (removed `font-size` override); related-articles section CSS cleaned up.
- **Marketplace** (`.claude-plugin/marketplace.json`) — renamed from `wjs-skills` to `claude-skills` to match the repository name; expanded skill registry from 14 to all 31 `wjs-*` skills so every skill can be installed by name.

## [2026-06-20]

### Added

- **`wjs-distilling-style`** — new skill: captures any writer's voice from a handful of sample articles and rewrites target text to match. Uses a 9-axis Style Fingerprint (sentence rhythm, paragraph length, vocabulary, tone, argument structure, metaphor use, emotional intensity, opening/closing conventions, author red lines) where each axis must be anchored with 2–3 verbatim sample sentences — abstract rules without real examples don't transfer. An independent "judge" subagent blind-tests every rewrite (only sees the Style Card anchors and the rewritten draft, never the original), scores each axis 1–5, and lists specific out-of-voice sentences; self-assessment is explicitly banned as the single biggest failure mode. A fact-skeleton discipline (list the source text's information points before rewriting, change only how things are said, never add or remove facts) prevents style transfer from becoming content editing. Style Cards are stored in a local `~/code/style-cards/<author-slug>/` library and never synced to the public repo, so others' drafts don't leak. Two modes: **distilling** (samples → `style-card.md`) and **rewriting** (target + Style Card → rewritten draft, up to 2–3 judge rounds). Triggers: `蒸馏文风` / `提炼XX的风格` / `把这篇改成XX的味儿` / `mimic this writer` / `match this author's style` / `/wjs-distilling-style`.
- **`wjs-publishing-appstore`** — new skill: companion to `wjs-publishing-testflight` covering the App Store submission step. Assumes the TestFlight CI pipeline is already in place and adds three scripts: `scaffold-metadata.sh` (creates the `fastlane deliver` metadata tree seeded from VoiceDrop copy), `shoot.sh` (scripted `simctl` screenshot capture — iPhone 6.9" is the only mandatory size for iPhone-only apps, one locale per run), and `release_lane.rb` (the `release` fastlane lane to paste into the existing Fastfile, with `submit_for_review: true` and encryption/IDFA compliance answers). Documents first-submission App Store Connect console prerequisites (age rating questionnaire expanded in 2025 with fields fastlane doesn't cover, pricing = Free, content rights, App Privacy nutrition label), iOS 26 Simulator quirks (mic-permission dialog cannot be suppressed via `simctl privacy grant`; ghost Liquid Glass tab labels are sim-only), the globally-unique `name` field trap, and the robust two-step ship pattern (let `beta` lane finish processing before dispatching `release skip_build:true`). Reference implementations: VoiceDrop and Cathier. Triggers: `提交 App Store` / `上架` / `app store 审核` / `准备截图和文案` / `submit for review` / `/wjs-publishing-appstore`.
- **README** — added `wjs-distilling-style` and `wjs-publishing-appstore` to the skills summary table; added `wjs-distilling-style` as a new subsection in section 9 "思维框架 / Perspective" and `wjs-publishing-appstore` as a new subsection in section 13 "iOS 持续集成 / iOS CI".

### Changed

- **`wjs-mining-voicedrop`** — safety change: R2 audio files are now **never deleted**. Previously the inbox entry was deleted from R2 after a confirmed successful run; now the skill marks processed files by creating sidecar marker files (`.processed` for completed items, `.empty` for short/silent files) in R2 instead of deleting them. This makes repeated runs idempotent without risking data loss if a step fails after the file has been downloaded but before the user confirms a draft.

## [2026-06-18]

### Added

- **`wjs-mining-voicedrop`** — new skill: closes the VoiceDrop loop on the Mac side. The VoiceDrop iOS app records a voice memo the moment you start speaking and uploads it to R2 as soon as you stop; this skill pulls every unprocessed `VoiceDrop-*.m4a` from the R2 inbox at `jianshuo.dev/files`, transcribes each one via `wjs-transcribing-audio` (Chinese: Volcano/豆包 ASR with AI typo correction), and passes the resulting SRT to `wjs-mining-articles` to produce WeChat public-account article drafts. The only new code is `scripts/voicedrop-inbox.sh` (`list` / `download` / `delete`, credentials read from `~/code/.env` at runtime and never written to code); everything else delegates to existing skills. Safety rule: R2 deletion only happens after a fully successful run (download to archive → transcribe → mine → user confirms at least one draft); on any failure — or if the user doesn't pick a topic — the file stays in the inbox for the next run. Short/zero-length files are detected via `ffprobe` and skipped without deletion. Triggers: `处理 VoiceDrop 录音` / `把新录音挖成文章` / `口述备忘变文章` / `处理一下我的录音` / `/wjs-mining-voicedrop`.
- **README** — added `wjs-mining-voicedrop` to the skills summary table and as a new subsection in section 1 "公众号 / WeChat".

### Changed

- **`wjs-publishing-wechat`** — two new mandatory workflow gates added (iterative updates across 7 commits):
  - **Step 1.5: 隐私扫描 (privacy scan)** — a hard gate inserted between polishing (Step 1) and title generation (Step 2): Claude scans every sentence for personal information — specific names, restaurant/venue names, precise locations/addresses, phone numbers, email addresses, WeChat IDs — and redacts or generalises any it finds before text is finalised. Uncertain items are surfaced to the user rather than silently deleted. Result is always reported: "隐私扫描：无" when nothing is found, otherwise each hit is added to the change log tagged "隐私". Detailed redaction rules and substitution examples live in `STYLE.md` section 10 (城市-level place names are kept; exact addresses and venue names are not).
  - **Step 5.5: 发布前选标题 (title selection gate)** — a hard gate inserted between file-pack creation (Step 5) and `upload-draft.sh` (Step 6): Claude must stop and present four title candidates — A (the current `meta.json` title, so "keep as-is" is explicit) plus B/C/D (three punchier alternatives grounded in real facts, concrete numbers, or counter-intuitive contrasts — never clickbait or marketing copy) — and wait for the user to pick one before uploading. The selected title is written back to `meta.json`; cover image is not regenerated unless the user asks.
  - Both gates appear as new items in the skill's Done Criteria checklist.

## [2026-06-17]

### Added

- **`wjs-publishing-testflight`** — new skill: sets up fastlane + GitHub Actions CI/CD for any iOS project, using the Cathier project as the reference implementation. Every push to `main` triggers a build on `macos-15` (Xcode 26.2): queries App Store Connect for the latest build number, increments it, runs `match` in readonly mode for code signing, builds an `app-store` IPA, and uploads to TestFlight. Auto-release logic fires on every 10th build (`build_num % 10 == 0`), bumping the minor marketing version and submitting to App Store review automatically; the developer can also trigger a release manually by changing `MARKETING_VERSION` in `pbxproj` and pushing. Ships three lanes (`beta`, `bump`, `release`), a complete `Appfile` / `Matchfile` / `Fastfile` / `Gemfile`, a ready-to-paste `build.yml` GitHub Actions workflow, and a step-by-step secrets setup guide. Triggers: `testflight` / `fastlane` / `自动构建` / `CI TestFlight` / `/wjs-publishing-testflight`.
- **README** — added `wjs-publishing-testflight` to the skills summary table and as new section 13 "iOS 持续集成 / iOS CI".

### Changed

- **`wjs-publishing-wechat` (`scripts/build-recent-articles.py`)**: The end-of-article related-reading block is now randomly shuffled (was newest-first), so every past article gets equal exposure rather than always surfacing the same recent ones. The section heading was also renamed from "最近文章" to "扩展阅读" to better reflect its purpose as a discovery aid rather than a chronological feed.
- **`wjs-publishing-wechat` (`scripts/upload-draft.sh`)**: Added a fixed Tokyo VPS proxy (`66.42.45.128:8888`) as the HTTPS/HTTP proxy for all outbound API traffic. This keeps the WeChat API exit IP stable and whitelisted, preventing intermittent `40164` (IP not in whitelist) errors that occurred when the local machine's IP changed.

## [2026-06-15]

### Changed

- **`wjs-publishing-wechat` — auto-injected "最近文章" link list**: `upload-draft.sh` now automatically appends a list of recently published articles to the end of each new post. Links use WeChat's native `mp_article_text_link` format (`data-linktype="2"`) so they are clickable in-app. The feature is driven by a new `scripts/build-recent-articles.py` helper that reads `publish.json` permalink ledgers from sibling article folders and writes an idempotent `<!--RECENT_ARTICLES_START/END-->` block into `article.md`. Defaults to 5 links; controlled by `WECHAT_RECENT_COUNT=N`. Disable with `WECHAT_PUBLISH_NO_RECENT=1`.
- **`wjs-publishing-wechat` — new `scripts/backfill-permalinks.py`**: One-time maintenance script that pulls the full published-article list from the WeChat MP web backend (`appmsgpublish` API, gated by browser session cookie) and backfills `permalink` + `published_at` into each local `publish.json` by exact title match. Auth via `WECHAT_MP_COOKIE`/`WECHAT_MP_TOKEN`/`WECHAT_MP_FAKEID` env vars or a session file at `~/.config/wjs-wechat/mp-session.env`. When credentials are configured, `upload-draft.sh` also calls this on each publish run to keep the ledger current. Supports `--dry-run`.
- **`wjs-publishing-wechat` (`scripts/gen-illustration.sh`)**: Removed the fixed center-crop to 1024×576 (16:9). The script now only resamples to 1024 px wide (proportional) and lets the model pick the aspect ratio that fits the content (3:2 / 4:3 for two-column comparisons, wide strip for single-row flows, portrait for deep hierarchies). This fixes labels being clipped at the top and bottom of tall illustrations.

## [2026-06-13]

### Changed

- **`wjs-x-increasing-follower`** — daily analytics ingested covering 2026-05-28 through 2026-06-12 (16 new days added to `state/daily.jsonl`). Experiment #1 (Bio 重写: 身份锚+硬证明+关注CTA) formally settled as **kept**: clean-traffic-day analysis (excluding the 2026-05-27 viral outlier and the 2026-05-23–26 impressions spike that inflated the baseline) shows conversion holding healthy at 36–48% on normal days, making the earlier -17% signal an artefact of baseline contamination rather than a real regression. Experiment #4 (置顶一条最强 thread) activated with an 8-day measurement window. `SCOREBOARD.md` regenerated: latest 7-day median conversion ratio 0.274, 90-day 0.333.

## [2026-06-10]

### Added

- **`wjs-cleaning-spam`** — new skill: cleans up 同城引流 spam replies (emoji-chain drain-account type) from 王建硕's X/Twitter posts. Because the X API block endpoint was removed (v2 returns code 34), the only programmatic weapons are **hide reply** (removes the reply from the thread for all non-author viewers) and **mute account** (suppresses future notifications). Workflow: (1) dry-run — outputs `flagged` and `borderline` JSON lists; (2) Claude manually reviews borderline entries to distinguish real comments from spam variants hiding invisible Unicode characters (U+034F, zero-width chars); (3) apply — hides + mutes the final confirmed set. State is stored in `state/cleaned.jsonl` so reruns are idempotent and rate-limit pauses (≈50 hides per 15 min) resume automatically. Covers the past 7 days only (X recent-search window limit). Ships a `scripts/clean_spam.py` with `--apply` and `--ids` flags. Triggers: `把这些spam删掉` / `清理X垃圾回复` / `推文下面好多引流号` / `clean spam replies` / `/wjs-cleaning-spam`.
- **README** — added `wjs-cleaning-spam` to the skills summary table and as a new subsection in section 10 "X 增长 / X Growth".

## [2026-06-09]

### Changed

- **`wjs-publishing-wechat` (STYLE.md)** — added three new formatting rules: (1) technical expressions and pseudocode (non-command forms such as `输出 = 函数（输入）` or `while true`) must use inline `` `code` `` — triple-backtick single-line wraps are explicitly banned because `md2wechat` renders them as empty `<code></code>` and the content is lost; (2) two or more parallel rhetorical questions inside a paragraph (e.g. "有什么工具？有什么 skill？") should be split into a `- ` bullet list, one question per item; (3) a rhetorical lead-in sentence that opens a new section (e.g. "那 Harness 是什么？") should stand alone as its own paragraph and be wrapped in `**bold**` to give readers a visible structural cue.

## [2026-06-08]

### Changed

- **`wjs-publishing-wechat` (scripts/gen-illustration.sh)** — illustration output is now always post-processed to a fixed 1024×576 (16:9) size: the image is first resampled to 1024 px wide (proportional), then center-cropped to 576 px tall. Previously the aspect ratio was model-chosen; now it is consistently 16:9.
- **`wjs-publishing-wechat` (STYLE.md)** — added a formatting rule for ordered lists with 10 or more items: use `<p>N. 内容</p>` instead of `<ol>`, because WeChat renders `<ol>` via CSS counters that only show single digits (10 appears as 0).

## [2026-06-07]

### Changed

- **`wjs-publishing-wechat` (STYLE.md)** — replaced the `**加粗**` (bold + red) emphasis convention with plain inline red: key conclusions and concept words are now marked with `<span style="color:#c0392b;">…</span>` (colour only, no bold). The section heading was renamed from "加粗加红" to "标红" to match. The 2–4 highlights-per-article rule and placement guidance (key conclusions, core concepts — not whole paragraphs or headings) are unchanged.

## [2026-06-05]

### Added

- **`wjs-polishing-x-engagement`** — new skill: rewrites a plain Chinese tweet into 2–3 high-engagement versions, each built on two building blocks — a **verified real fact** (looked up live via `web_search`, never fabricated) + an **engagement hook** (leaves a gap readers instinctively want to fill). Five hook types in the rotation: historical-pattern extrapolation (strongest), question, fill-in-the-blank, counter-intuitive reveal, and binary-choice. Style rules are strict: short, plain, conversational — no literary flourish, no filler adjectives. Every output includes a fact source line for the user to verify before posting; when a strong archival image exists `image_search` surfaces it. Triggers: `润色这条推` / `改写这条推文` / `让它更有互动` / `帮我把这条发得更好` / `/wjs-polishing-x-engagement`.
- **README** — added `wjs-polishing-x-engagement` to the skills summary table and as a new subsection in section 10 "X 增长 / X Growth".

## [2026-06-04]

### Added

- **`wjs-publishing-hugo`** — new skill: conversational Hugo blog backend. No CMS, no `/admin` page — tell Claude what to post and it edits `content/`, adds images, commits, pushes, and auto-deploys via the repo's existing CI. Ships `scripts/new-post.py` (generates correct front matter with timezone-aware dates, URL, and categories), `scripts/categories.sh` (lists existing categories to avoid duplicates and supports bulk rename/merge), `scripts/add-image.py` (places images under `static/uploads/<year>/`, auto-resizes above 2000 px), and `scripts/publish.sh`. Adapts to any Hugo repo's existing front matter conventions — reads a sample post before writing. Triggers: `发一篇博客` / `给 Hugo 加文章` / `博客后台` / `/wjs-publishing-hugo`.
- **`wjs-looping-feedback`** — new skill: installs a self-driving feedback loop into any website repo using only the repo owner's own GitHub Actions and auth (Pro/Max OAuth token or `ANTHROPIC_API_KEY` — no hosted service, no extra billing). A floating "提个建议" button lets allowlisted visitors submit suggestions as prefilled GitHub Issues; the `feedback.yml` workflow gates on the allowlist, invokes Claude Code to make the requested change per `.feedback/INSTRUCTIONS.md`, auto-commits to `main`, updates a `/_feedback` dashboard with every suggestion and its commit, and closes the issue. One-click revert via a `revert: #N` issue. Supports Hugo, Next.js, Astro, and static sites. Includes a note on the GitHub Pages `workflow_run` bridge needed when the deploy itself is a GitHub Actions workflow. Triggers: `给网站加个反馈对话框` / `提一句话就自动改网站` / `feedback loop` / `/wjs-looping-feedback`.
- **README** — added `wjs-publishing-hugo` and `wjs-looping-feedback` to the skills summary table; added dedicated sections (section 11 expanded to cover both Hugo blog skills, new section 12 for the feedback loop skill); section 11 renamed from "博客迁移 / Blog Migration" to "Hugo 博客 / Hugo Blog".

### Changed

- **`wjs-converting-wp-to-hugo`** — iterative refinements to the WordPress → Hugo migration pipeline (2 commits).

## [2026-06-03]

### Changed

- **`wjs-publishing-wechat`** — major structural refactor across 19 commits: (1) a new **`STYLE.md`** file extracted as the dedicated style-authority document for 王建硕's WeChat writing voice — covers the first principle (light polish, <5% edits), voice DNA (assertive conclusions, oral register preserved, AI referred to as "他" not "它", human-subject sentence preference), length constraints (800–1000 characters default, hard cap 1500), bold-red rules (2–4 `**...**` per article on key conclusions and concepts, never on whole paragraphs or headings), full typography guide (盘古之白, raw-HTML blockquote, fenced code blocks), paragraph-break rules, title/summary guidelines, and a 10-row "never do" red-line checklist; (2) **SKILL.md** restructured to focus exclusively on workflow and mechanism (scripts, image generation, HTML conversion, publishing steps) — all style decisions now delegate to STYLE.md, which wins in any conflict; (3) new **`scripts/open-draft-edit.sh`** script for opening a WeChat draft directly for editing; (4) iterative updates to `scripts/upload-draft.sh` and `scripts/publish.sh`; (5) skill-level README.md rewritten in Chinese.

## [2026-05-31]

### Changed

- **`wjs-syndicating-articles`** — X (Twitter) posting is now structurally skipped rather than conditionally skipped based on tweeting history. `syndicate.sh` always bypasses X, with an explicit comment noting it is "owned exclusively by `wjs-tweeting-from-articles`" — this prevents any risk of double-posting regardless of history state. Also migrated the `articles_dir` path and scheduler `WORKDIR` from the iCloud Documents location to `~/code/wechat-publish/`, and removed the now-obsolete `run-scheduled.sh.retired` file.

## [2026-05-30]

### Added

- **`wjs-converting-wp-to-hugo`** — new skill: migrates any WordPress site to a Hugo + Markdown + git static site deployed on GitHub Pages. Inputs are the WXR export (`.xml`) and the `wp-content/uploads/` folder — fully offline, zero third-party dependencies. Preserves `/archives/<id>/` URLs 100% so old links never break. Ships a TDD converter (`wxr_to_hugo.py` + `test_wxr.py`), a `verify_build.py` that asserts every old URL is present in the build, a hand-written minimal Hugo theme (CJK-friendly, zero submodules), and a GitHub Actions workflow. Security-first: WXR contains password-protected post bodies and author emails — `.gitignore` uses root-anchored patterns so sensitive files are never committed. Password-protected posts and scaffold pages always require explicit user decision before publishing. Triggers: `把 WordPress 迁成 Hugo` / `wordpress 转静态站` / `migrate WordPress to Hugo` / `WXR to Hugo` / `/wjs-converting-wp-to-hugo`.
- **README** — added `wjs-converting-wp-to-hugo` to the skills summary table and as new section 11 "博客迁移 / Blog Migration".

### Changed

- **`wjs-x-improving-content`** — state data refreshed: `state/tweets.jsonl` and `state/versions.jsonl` updated with latest tweet impression records; `state/SCOREBOARD.md` regenerated.

## [2026-05-28]

### Changed

- **`wjs-publishing-wechat`** — SKILL.md significantly condensed and streamlined across five iterative commits: verbose multi-bullet "不要做的事" list collapsed to a single inline rule; 盘古之白 section shortened (noting that `upload-draft.sh` already runs `pangu.py` automatically, so Claude doesn't need to); word-count script reformatted as a proper fenced code block; "介绍 skill 的文章：末尾必须附安装方法" section simplified from a per-platform table to a single agent-invocation instruction ("tell your AI agent to install the SKILL.md URL"); wording tightened throughout without changing any underlying capabilities or workflow steps.
- **`wjs-x-increasing-follower`** — daily analytics data ingested: `daily.jsonl` now includes 2026-05-27 (840 profile visits, 102 new follows, ratio 0.121). Experiment #1 (Bio rewrite) state updated with a note flagging the 2026-05-27 spike as an outlier viral day (a quoted-tweet drove anomalous curiosity traffic — ratio 0.121 is not a representative conversion signal; evaluation window extended by one day). After-value for Experiment #1 updated to the current live bio text. SCOREBOARD.md regenerated.

## [2026-05-27]

### Added

- **`wjs-x-increasing-follower`** — new skill: treats X follower growth as an engineering discipline with numbered A/B experiments. Every profile change is tracked with a hypothesis, a before-state for rollback, and a verdict measured against a north-star metric of new followers ÷ profile visits (conversion ratio) — immune to one-off viral traffic spikes. `daily-check.sh` ingests the X Analytics CSV export, scores running experiments, and surfaces keep / rollback recommendations (rollback always requires explicit user confirmation; never silently mutates bio). Triggers: `涨粉` / `X 涨粉实验` / `A/B 测我的 profile` / `今天的涨粉检查` / `/wjs-x-increasing-follower`.
- **`wjs-x-improving-content`** — new skill: treats X tweet quality as an engineering problem — iterates on `prompts/x/prompt.md`, attributes each tweet to the git-SHA-versioned prompt that generated it, and measures effectiveness by median impressions per mature tweet (≥3 days old). Content-feature analysis (angle / length / topic) is the most actionable signal for prompt edits; version comparisons give directional guidance only (≥5 mature tweets per version required before a verdict). Data comes from the X Analytics Content CSV export (`inbox/` directory). Paired companion to `wjs-x-increasing-follower`: that one optimises profile→follow conversion; this one optimises prompt→impression. Triggers: `改 X 的 prompt` / `X 内容改进` / `哪版 prompt 最好` / `/wjs-x-improving-content`.
- **README** — added `wjs-x-increasing-follower` and `wjs-x-improving-content` to the skills summary table and as new section 10 "X 增长 / X Growth".

### Changed

- **`wjs-publishing-wechat`** — iterative content updates.
- **`wjs-tweeting-from-articles`** — iterative workflow updates.
- **`wjs-syndicating-articles`** — iterative update.

## [2026-05-26]

### Changed

- **`wjs-tweeting-from-articles`** — continued iterative workflow refinements across the day: further updates to article-selection logic, scheduling, and tweet-generation flow. (7 commits, including a handful dated 2026-05-27 in UTC.)
- **`wjs-editing-multicam`** — iterative update to the polysync-driven multicam edit pipeline.
- **`wjs-overlaying-video`** — three iterative updates to the HyperFrames-based post-production overlay workflow.
- **`wjs-uploading-video`** — minor update to the YouTube upload flow.

## [2026-05-25]

### Changed

- **`wjs-syncing-multicam`** — implementation migrated to the open-source **`polysync`** pip package (`pip install polysync`; driven via `polysync sync` / `polysync verify`). Added multi-probe drift detection with linear fit — corrects 5–50 ppm clock drift between cameras over long shoots. Added auto-selection of the loudest audio stream per file, handling Sony FX6 MXF clips where `a:0`/`a:1` are silent and the room mic sits on `a:2`/`a:3`. Reference input now also receives a `.sync.json` sidecar (`delta_seconds: 0`) so downstream tools can treat all inputs uniformly.
- **`wjs-editing-multicam`** — implementation migrated to `polysync` (`polysync edit` builds the decision list; `polysync render-cuts` / `render-pip` render). New render flags: `--log slog3` (S-Log3 → Rec.709 LUT applied after downscale for speed); `--rotate N:DEG` (per-cam rotation for physically-tilted cameras without a rotation flag); `--width`/`--height`/`--fill` (vertical output for 小红书/Shorts/Reels); `--duck-audio` + `--audio-cams` (speaker-gated multi-mic mix — keeps the active speaker's close mic and ducks the rest, replacing the single-cam soundtrack with a much cleaner signal). Added detailed preflight checklist covering color profile, orientation check, and delivery format. Documented per-mic baseline-normalized speaker attribution and deliberate cutaway injection for richer cut logic beyond raw energy-switching.
- **`wjs-tweeting-from-articles`** — added batch scheduling mode: enqueue multiple articles at once and auto-post at a configurable interval (every N hours). Updated `pick-next-article.sh` selection logic; cleared stale state files (`today-angle.txt`, `today-tweet.txt`). Continued iterative workflow refinements.
- **`wjs-transcribing-audio`** — hardened the Whisper path: explicit 10-min chunking at 64 kbps mono MP3 for resilience under flaky proxies; added offline local `openai-whisper` (medium model) as a quality-floor fallback when no API access is available; tightened guidance on never using `response_format=srt` — always request word-level timestamps and assemble cues with the punctuation-aware assembler. Continued iterative routing improvements.
- **`wjs-publishing-wechat`** — added **加粗加红** enforcement rule: every article must contain 2–4 `**bold**` spans (rendered as red `<strong>` by `upload-draft.sh`), placed on key conclusions and core concept words — never on whole paragraphs or transitions. Zero instances = article is not finished. Also enforced 盘古之白 (space between CJK and Latin/digit runs).
- **`wjs-converting-text-to-video`** — iterative update to the daily upload batch script.
- **README** — updated `wjs-syncing-multicam` and `wjs-editing-multicam` sections to reference the `polysync` package, the drift-correction approach, and new render flags (log grading, rotation, vertical output, speaker-gated audio); updated `wjs-publishing-wechat` to document the 加粗加红 requirement; updated `wjs-tweeting-from-articles` to note batch scheduling mode.

## [2026-05-24]

### Added

- **`wjs-mining-articles`** — new skill: turns a video's SRT into multiple standalone 微信公众号 articles. Reads the transcript, identifies 2–6 distinct topics (or more for long interviews), polishes each into an 800–1000-word article in 王建硕's natural written voice, creates WeChat drafts, and optionally queues posts to X. Supports both monologue and interview/dialogue sources — for interviews Claude asks the user to confirm which speaker is 王建硕 before extracting his perspective, and automatically skips mic-check chatter, setup banter, and off-camera breaks. Triggers: `把这个视频写成文章` / `从字幕里挖文章` / `这个 SRT 能写几篇` / `把对谈写成文章` / `/wjs-mining-articles <srt>`.
- **README** — added `wjs-mining-articles` to the skills summary table and as a new subsection in section 1 "公众号 / WeChat".

### Changed

- **`wjs-syndicating-articles`** — iterative workflow refinements (38 commits across the day, consolidating scripts and edge-case handling).
- **`wjs-publishing-wechat`** — minor wording fix in the formatting section; further iterative content updates.
- **`wjs-tweeting-from-articles`** — updated `pick-next-article.sh`; cleared stale state files (`today-angle.txt`, `today-tweet.txt`); further iterative updates.
- **`wjs-transcribing-audio`** — multiple iterative updates to transcription routing and SRT assembly.
- **`wjs-overlaying-video`** — extensive iterative updates to the HyperFrames-based post-production workflow and overlay logic.
- **`wjs-segmenting-video`** — workflow refinements to the topic-boundary detection and clip-extraction pipeline.
- **`wjs-reframing-video`** — workflow refinements to the speaker-tracking crop logic.
- **`wjs-converting-text-to-video`** — updated `daily-upload-batch.sh` upload script.

## [2026-05-23]

### Added

- **`wjs-syndicating-articles`** — new skill: syndicates the latest unpublished 微信公众号 article across social platforms in one run. Extracts a ≤120-character core copy, then posts to API platforms (X / Bluesky / Threads / LinkedIn) when credentials exist and writes a copy-paste outbox (`outbox/<date>-<slug>/`) for manual platforms (Facebook / 小红书 / 即刻 / 知乎). Fully idempotent via `state/history.jsonl` — re-runs only retry platforms that didn't succeed. Missing or expired credentials auto-degrade to the outbox without failing other platforms. Supports `--dry-run`, `--open`, and `--mark <slug> <platform>`. Triggers: `分发文章到各平台` / `同步到社交平台` / `今天的文章发各平台` / `/wjs-syndicating-articles`.
- **README** — added `wjs-syndicating-articles` to the skills summary table and as a new subsection in section 6 "分发 / 上传 / 推广".

### Changed

- **`wjs-publishing-wechat`** — added two new formatting sections: (1) **加粗加红**: every article must include 2–4 `**bold**` spans, rendered as red by `upload-draft.sh`; placed on key conclusions / core concept words, never on whole paragraphs or transitions; (2) **命令/代码**: standalone commands must be formatted as full code blocks (淡底色 HTML `<section>` or fenced `bash` block), not inline code.

## [2026-05-21]

### Removed

- **`wjs-picking-comments`** — retired the dedicated comment-picking skill. The 上篇精选留言 footer idea didn't pan out; the skill and all its scripts (`build-footer.py`, `capture-comment-url.sh`, `fetch-latest-from-rss.py`, `inject-footer.py`, `select-elected-comments.py`) have been deleted.

### Changed

- **`wjs-publishing-wechat`** — removed Step 5.5 (the 精选留言 footer integration step) from the publishing workflow now that `wjs-picking-comments` is gone. The `discover-prev-elected.sh` script reference and related "Done When" checklist item were removed. The workflow summary now goes directly from cover/illustration generation (step 7) to outputting publish instructions (step 8). Minor wording cleanup in the Raw HTML 块透传 description (example updated from "上篇精选 footer" to generic "引用/注释卡片").

## [2026-05-20]

### Added

- **`wjs-teaching-english`** — new skill: turns a single English word into a self-contained HLS "supercut" lesson built from the mira video base. Stitches every season2 clip where the word is spoken (via the search-app `/api/playlist`, COS URLs) into one `.m3u8`, prepended with a bilingual word-intro card (word + IPA + 中文 gloss + usage, Volcano TTS) and appended with a 关注王建硕 CTA card. No MP4 is burned — only the two cards are rendered as small `.ts` files, encoded to match the supercut's codec/fps so the first HLS discontinuity needs no decoder re-init. Triggers: `teach <word>` / `讲讲 <word>` / `学英语 <word>` / `把 <word> 做成视频` / `/wjs-teaching-english <word>`.
- **README** — added `wjs-teaching-english` to the skills summary table and added new section 7 "英语教学 / English Teaching"; renumbered former sections 7–8 to 8–9.

## [2026-05-18]

### Added

- **`wjs-converting-text-to-video`** — new skill: turns a 王建硕-style WeChat `article.md` into a narrated portrait video (1080×1920, 30–90 s). Full 9-step pipeline: (1) split article into 5–10 visual scenes using a 16-template mix (Hero / Contrast / List / Stat / Quote / Geometric); (2) enforce Scene Mix Rule (≥4 template types, ≥1 color-flip, font-size span ≥240 px, ≥2 rhythm switches); (3) write narration chunks; (4) TTS via Volcano 火山引擎 (default: 阿虎对话 `zh_male_ahu_conversation_wvae_bigtts`, with documented backup voices); (5) generate abstract watercolor background with GPT Image 2 (6 themes: tech / personal / reflection / warning / growth / abstract); (6) author HyperFrames CSS/GSAP `index.html` with ≥3 Modern Motion Techniques (kinetic typography, mask reveal, number ticker, etc.); (7) add SFX (tick/chime/bell); (8) lint → inspect → render via HyperFrames CLI; (9) daily-cron upload to YouTube (portrait → Shorts). Triggers: "把这篇文章做成视频" / "做一个解说视频" / "讲解视频" / `/wjs-converting-text-to-video`.
- **README** — added `wjs-converting-text-to-video` to skills table and as new section 2 "文章转视频 / Article to Video"; renumbered subsequent sections 2–7 → 3–8; added article-to-video entry in the 典型工作流串接 pipeline diagrams.

## [2026-05-17]

### Changed

- **`wjs-publishing-wechat`** — Scripts reorganized into a `scripts/` subdirectory (gen-cover-ai.sh, gen-illustration.sh, publish.sh, upload-draft.sh moved); two new comment-fetching scripts added: `fetch-comments.sh` (API-based) and `fetch-comments-by-cookie.sh` (browser-cookie auth, no API key needed); `mass-send.sh` added for batch messaging; `upload-draft.sh` substantially expanded. Installation instructions in skill-promo articles simplified: replaced the per-platform `cp -r` command table with a single "tell your AI agent to install the SKILL.md URL" instruction (agent installs it natively; Hermes gets its own one-liner). `## 后注` is no longer a default article section — it's opt-in only for genuine footnotes. Illustration placement logic updated to match.
- **`wjs-eating-and-growing`** — Skill description made fully user-agnostic ("帮用户" not "帮王建硕"). Step 3 renamed from "旧权重" to "旧参数" throughout — a terminology clarification that makes the distinction from Step 4's "新参数" cleaner. Removed attribution to Mars 任鑫 from the framework table. Refined example prompts in Steps 1 and 2.
- **`wangjianshuo-perspective`** — Minor style refinement in the out-of-scope handling note: removed the illustrative "correct me if I am wrong" phrase (the broader guidance still instructs Claude to handle uncertainty with humility).

## [2026-05-16]

### Changed

- **`wangjianshuo-perspective`** — added three new expression constraints to the bilingual style guide: (1) **惜字如金** (brevity): short is always the default — if removing a sentence loses nothing, cut it; (2) **平** (plainness): explicit small-word examples, e.g. prefer "用" over "使用", "想" over "思考"; (3) **不用反问句** (no rhetorical questions): say "this is wrong" directly rather than "isn't this wrong?" — genuine open questions are fine, rhetorical装腔 ones are not. The "绝不做的" (never-do) list updated to include all three constraints.
- **`wjs-eating-and-growing`** — added a full worked example (朋友群约吃饭 scenario) showing what a complete 5-line output looks like in practice, plus a 4-step "why" ladder so both users and Claude can verify that each row genuinely answers the row above it.
- **`wjs-publishing-wechat`** — multiple iterative content updates.
- **`.claude` settings** — disabled background worktree isolation for this repo.

## [2026-05-15]

### Changed

- **`wjs-eating-and-growing`** — expanded from 4 steps to 5. The new fifth step separates "旧权重 (old pattern)" from "新参数 (new parameter)": users now explicitly name the entrenched interpretation pattern they're overwriting (Step 3) before defining the replacement response mode (Step 4), making the L3-weight update more precise. Final output block is now 5 lines: 堑 / 自动输出 / 旧权重 / 新参数 / 下次的那一秒.
- **`wjs-publishing-wechat`** — multiple iterative content updates (exact scope tracked in skill directory).
- **README** — updated `wjs-eating-and-growing` entry from 4-step to 5-step description throughout skills table and dedicated section.

## [2026-05-14]

### Added

- **`wangjianshuo-perspective`** — new skill: distilled thinking OS for Wang Jianshuo (王建硕). Synthesised from ~1M-word English blog + ~1.09M-word Chinese blog (2002–2022). Activates on triggers like "用王建硕的视角" / "Jian Shuo Wang perspective" / "切换到王建硕"; Claude then speaks directly as Wang Jianshuo until the user says "退出". Includes 7 core mental models, 10 decision heuristics, and bilingual voice guidelines.
- **`wangjianshuo-perspective/yuanqi-prompt.md`** — condensed (~4000-char) version of the persona prompt for the 元器 (Yuanqi) platform, with example title-generation outputs and intellectual-lineage context.

### Changed

- **`wjs-eating-and-growing`** — simplified from 6 steps to 4: the framework now runs ① capture the hot moment → ② root cause → ③ one-line insight → ④ minimum next action. Dropped the layer-diagnosis and fire-test as separate steps; the L1/L2/L3 model is still the conceptual backbone but no longer a user-facing prompt step.
- **`wjs-publishing-wechat`** — iterative content update (exact changes tracked in skill directory).
- **README** — added Claude Code install instructions (npm / npx / native-installer paths); added `wangjianshuo-perspective` to skills table and dedicated section.

## [2026-05-13]

### Added

- **`wjs-eating-and-growing`** — new skill: 6-step interactive reflection framework ("吃一舍长一智"). Diagnoses which of three layers (L1 knowledge gap / L2 in-the-moment retrieval / L3 default reaction) caused a setback, then prescribes the right training modality for that layer. Replaces the earlier `eat-grow` skill.
- **`.claude-plugin/marketplace.json`** — the repo is now installable as a Claude Code marketplace plugin (`claude plugin marketplace add jianshuo/claude-skills`).
- **`LICENSE`** — MIT licence added.

### Changed

- **`wjs-prompting-skills` renamed to `wjs-promoting-skills`** — the skill is about *marketing / promoting* skills externally (X posts, community drafts), not about prompting. Name corrected to remove ambiguity.
- **`wjs-promoting-skills`** — multiple iterative improvements to the daily automation flow, rotation rules, X post format constraints, and community-draft templates.
- **README** — documented three install paths (ClawHub / marketplace / git clone) and added a compatibility section listing Claude Code, OpenAI Codex CLI, Cursor, Gemini CLI, and Goose.

## [2026-05-12]

### Changed

- **Renamed all skills to V-ing (gerund) convention** — skill directories now describe *what action is happening*, which aligns with Claude Code's auto-loading trigger logic. Mapping:
  - `wjs-burn-subs` → `wjs-burning-subtitles`
  - `wjs-transcribe` → `wjs-transcribing-audio`
  - `wjs-translate-srt` → `wjs-translating-subtitles`
  - `wjs-dub` → `wjs-dubbing-video`
  - `wjs-video-overlay` → `wjs-overlaying-video`
  - `wjs-video-segmentation` → `wjs-segmenting-video`
  - `wjs-translate-video` → `wjs-localizing-video`
  - `wjs-wechat-publish` → `wjs-publishing-wechat`
  - `wjs-video-upload` → `wjs-uploading-video`
  - `wjs-make-it-right` → `wjs-auditing-project`
  - `wjs-multicam-edit` → `wjs-editing-multicam`
  - `wjs-multicam-sync` → `wjs-syncing-multicam`
  - `wjs-video-crop` → `wjs-reframing-video`
- **README rewritten** with updated skill names, improved catalog table, grouped workflow sections, and end-to-end pipeline diagrams.
- **`wjs-publishing-wechat`**: Cover image (题图) is now always AI-generated. Removed the interactive prompt that asked the user to choose a cover option.

### Updated (skill content)

- `wjs-publishing-wechat` — multiple iterative improvements throughout the day.
- `wjs-overlaying-video` — content updates.
- `wjs-segmenting-video` — content updates.
- `wjs-localizing-video` — content updates.
- `wjs-burning-subtitles` — content updates.
- `wjs-dubbing-video` — content updates.
- `wjs-translating-subtitles` — content updates.
- `wjs-transcribing-audio` — content updates.
- `wjs-uploading-video` — content updates.
