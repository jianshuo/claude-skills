---
name: wjs-running-dudu-town
description: Use when working on 嘟嘟镇 — 小熊嘟嘟的家庭设施：嘟嘟咖啡馆 (dudu.jianshuo.dev) / 小杰咖啡馆 (xiaojie.jianshuo.dev) 的点单、接单台、商品管理、每日早报、嘟嘟→小杰问候、订单推送，嘟嘟bus（扫地机公交车 bus.py）、嘟16刷脸机 iPhone app、小米插座「台灯」按钮，或 pro 发出声音/不该出声。Triggers — "嘟嘟咖啡馆", "小杰咖啡馆", "接单台", "早报", "嘟嘟bus", "刷脸机", "台灯按钮", "pro 不要出声", "加商品", "改菜单".
---

# 嘟嘟镇运维手册

嘟嘟（东京，UTC+9）和小杰（北京，UTC+8）是两只小熊，各开一家咖啡馆，共用**一个** Cloudflare Worker。
家里的嘟嘟bus、刷脸机、插座按钮都往这个 Worker 上报。

## 铁律（用户明确定过的）

| 规则 | 原因 |
|---|---|
| **pro 不主动出声**：dudu-shop、home-music 的 launchd 已 bootout+disable，音量 0；早报/实况只在接单台点播 | 用户 2026-11-22 要求 |
| pro 上插座守护进程在跑时，**绝不手动开关「台灯」插座** | 会触发家里真实播报 |
| 改菜单在接单台「🛍 商品管理」里点，**不要改 menu*.js** | 菜单真源是 D1 `menu_items`；menu*.js 只做首次种子 + 分类/量词 |
| Worker 里的 AI **用国内豆包，不用 Claude/海外模型** | Worker 可能从香港出口，海外模型不可用 |
| 自己的仓库验证后直接 push main，不开 PR | 全局约定 |

## 位置速查

| 东西 | 位置 |
|---|---|
| 代码 | `~/code/lab/dudu-cafe/`（lab 私有 monorepo） |
| Worker 入口 / 店铺配置 | `src/worker.js` 的 `SHOPS`（id、菜单、密码变量、城市、时区、经纬度）；`shopOf(url)` 按域名分店，也认 `?shop=xiaojie` |
| 菜单存取 | `src/menu-store.js`（D1 `menu_items` / `menu_images`，图走 `/img/m/<shop>/<id>.jpg`） |
| 早报 + 问候 | `src/morning-report.js` |
| 接单台 | `public/shop.html` + `public/shop.js`（两家共用，小杰版靠 Worker 出口 `BRAND_XIAOJIE` 替换店名/图） |
| 表结构 | `schema.sql`（orders, morning_reports, menu_items, menu_images, dudu_greetings, bus_trips, town_events, town_state, reader_diag, udid_requests） |
| 接单密码 | 嘟嘟：Worker secret `ADMIN_KEY`（pro `~/.dudu-cafe/open-shop.sh` 里也有）；小杰：`ADMIN_KEY_XIAOJIE`（neo `~/code/.env` 的 `XIAOJIE_ADMIN_KEY`）。请求头 `x-admin-key` 或 `?key=` |
| 其他 secret | `VD_PUSH_TOKEN`（订单推送）、`VOLC_TTS_*`（语音）、`VOLC_ARK_API_KEY`（豆包） |
| 嘟嘟bus / 插座 | `~/code/lab/mi-vacuum-route/`（bus.py、plug_button.py），**运行在 pro**（http://192.168.0.210:8770） |
| 刷脸机 app | `~/code/lab/dudu-reader/`（Ad Hoc 安装页 dudu.jianshuo.dev/app/） |
| 小杰品牌替换表 | `src/worker.js` 顶部的 `BRAND_XIAOJIE` |
| pro 上的 launchd | 在跑：`com.jianshuo.dudu-bus`、`com.jianshuo.dudu-plug-button`；**必须保持 disabled**：`com.jianshuo.dudu-shop`、`com.jianshuo.home-music`（9:30 早报 `com.jianshuo.dudu-morning` 已删） |
| 更多历史 | `~/code/jianshuo-memory/08-infrastructure/dudu-cafe.md` |

## 常用操作

```bash
cd ~/code/lab/dudu-cafe
npx wrangler deploy --config wrangler.toml                     # 部署
npx wrangler d1 execute dudu-cafe --remote --config wrangler.toml --command "CREATE TABLE IF NOT EXISTS ..."   # 改表：只跑新增的那几句，别整份 schema.sql 跑
K="x-admin-key: <密码>"
curl -s -H "$K" https://xiaojie.jianshuo.dev/api/shop/reports            # 看早报（只显示当天）
curl -s -X POST -H "$K" https://xiaojie.jianshuo.dev/api/shop/reports/generate   # 重新生成今天的早报
curl -s -H "$K" https://dudu.jianshuo.dev/api/shop/menu                  # 后台菜单（含下架），先查商品 id
curl -s -X POST -H "$K" -H "content-type: application/json" https://xiaojie.jianshuo.dev/api/shop/menu/items -d '{"id":"<id>","price":40}'   # 改价：只传要改的字段
npx wrangler tail dudu-cafe --format pretty                              # 看线上日志（[order-push] 等）
npx wrangler d1 execute dudu-cafe --remote --config wrangler.toml --command "SELECT id,shop,day,status,total FROM orders ORDER BY created_at DESC LIMIT 10"
ssh pro 'launchctl list | grep dudu; launchctl print-disabled gui/$(id -u) | grep -E "dudu|music"'   # 确认 pro 上该跑的在跑、该停的停着
```

商品字段：`name`（≤30 字）、`price`（**整数元**，0–9999）、`cat`（必须是该店 `CATEGORIES` 里的 id，见 menu*.js）、`en`、`desc`（≤120 字）、`hidden`（下架）、`image`（dataURL）。不带 `id` 就是新增，id 自动生成为 `p` 加 8 位。

## 功能怎么工作

- **订单**：`POST /api/orders`，价格由服务端按 D1 菜单算，下架商品拒收。订单存名称和价格快照，改价、删商品不影响旧单。日期按店铺时区算。
- **订单推送**：`notifyNewOrder` 通过 **service binding `VD_AGENT`**（voicedrop-agent）调 `/agent/push/admin`，`cc` 带上 CZ 的 anon id，用户和 CZ 都能收到。
- **商品管理**：`GET /api/shop/menu`，`POST /api/shop/menu/items` 新增或修改（只传 `{id, hidden}` 就是上下架；`image` 传 dataURL，前端先压到 600px），`POST /api/shop/menu/items/<id>/delete` 删除。某家店第一次访问时自动从 menu*.js 导入种子。
- **每日早报**（两家都有）：每家店当地 7 点以后，第一次打开接单台时生成（懒生成，因为 Free plan 的 cron 名额已满）。内容是昨天的订单、营业额、热卖、谢谢顾客、未完成单，当地天气（Open-Meteo），心情和今日推荐；嘟嘟版另有嘟嘟bus 和刷脸机。音频走 `/api/shop/tts`（火山 seed-tts，≤1000 字）。
- **嘟嘟→小杰问候**（只在小杰早报里）：嘟嘟接单台「💌」写一句 = 指令，存进 `dudu_greetings`（按北京日期），豆包 `doubao-seed-2-1-pro-260915` 扩写成嘟嘟口吻并加上东京/北京天气、嘟嘟咖啡馆和 bus；扩写失败时用原话加模板。不写就用模板自动问候。保存后如果小杰今天的早报已生成，会马上重新生成。接口 `/api/shop/greeting` 只在嘟嘟这边有，小杰调用返回 404。
- **嘟嘟镇实况**：bus.py 和刷脸机上报到 `town_events`/`town_state`；`/api/shop/live` 生成播报稿；`/api/shop/announce?key=` 远程触发接单台播放（接单台 4 秒轮询一次）。

## 踩过的坑

| 症状 | 原因 / 解法 |
|---|---|
| Worker 调同账号另一个 Worker 的公网 URL 悄悄失败（error 1042） | 改用 `[[services]]` service binding |
| `wrangler deploy` 报 10072 | Free plan 最多 5 个 cron，已满：改成打开页面时懒生成 |
| 接单台订单被一块东西整个遮住 | `.done` 跟 style.css 里点单页「下单成功」的全屏层重名，订单状态 tag 用 `.tag.ok` |
| 表单里 `f.hidden` 读不到复选框 | `form.hidden` 是元素自带的属性，复选框别取名 `hidden`（现在叫 `offsale`） |
| ssh 启动的 Python 连局域网报 EHOSTUNREACH（Errno 65） | macOS「本地网络」权限，需要用户在 pro 上授权 |
| osascript 控制 Music 超时，或 `/usr/bin/python3` 被 Xcode license 卡住 | 自动化权限；launchd 改用 `/opt/homebrew/bin/python3` |
| 改了小杰页面的文案没生效，或嘟嘟页面被误改 | 小杰页面靠 `BRAND_XIAOJIE` 文本替换，改嘟嘟原文时要同步更新替换表 |
| 后台 worktree 会话里 `cd x && git ...`、`source`、复杂 heredoc 被拒 | 用 `git -C <worktree 绝对路径>`；脚本写进 `$CLAUDE_JOB_DIR/tmp` 再执行 |
| 把 key 写进 Worker secret 被权限分类器拦下 | 先问用户，用户同意后再用管道 `wrangler secret put` |

## 改完怎么验证

1. `node --check` 检查每个改过的 js 文件。
2. 部署后用 curl 跑一遍接口（拿小杰做测试；测试数据用完删掉，测试问候发空文本清掉）。
3. 改了 UI 的话，用无头 Chrome 以 390×844 截图看一眼。
4. 提交 lab，并 push 到 main；新的决定追加进记忆库的 `dudu-cafe.md`。
