---
name: wjs-setup-china-vless
description: Use when 王建硕 is abroad and wants a temporary mainland-China exit (回国 VPN) for his phone/Mac — spins up an hourly-billed Tencent Cloud CVM (default 上海), installs sing-box with VLESS-Reality + Shadowsocks-2022, verifies a China exit IP end-to-end, hands back Shadowrocket QR codes/links; and tears everything down when done. Triggers — "开个回国VPN", "国内开个vless", "开一台国内代理", "删 yh", "关掉回国VPN", "回国节点还在吗", "/wjs-setup-china-vless".
---

# wjs-setup-china-vless

人在国外，要一个**中国大陆出口 IP**（国内 App、视频版权区、国内站点）。按小时开一台腾讯云 CVM 跑 sing-box，用完就删，不留常驻机。

## Core Principle

**按量开、用完删、状态落盘。** 每台机器的实例/安全组/密钥 ID 和节点凭据都写在 `~/.config/china-vless/<name>/state.json`，`down` 只靠这份状态清理，不靠记忆。开机同时往提醒事项「收件箱」加一条删机提醒，`down` 时自动勾掉——忘删就一直扣钱。

## Workflow

脚本：`node ~/.claude/skills/wjs-setup-china-vless/scripts/china-vless.mjs`（下文简称 `cv`）

| 用户说 | 做 |
|---|---|
| 开 / 开个回国 VPN（没给名字默认 `yh`） | `cv up <name> [--region ap-shanghai]`（约 3–5 分钟）|
| 删 X / 关掉 / 用完了 | `cv down <name>` |
| 还在吗 / 花了多少 | `cv status` |
| 再发一次二维码 | `cv links <name>` |

`up` 结束输出 JSON：IP、机型、¥/h、端口、`test`（本机分别经 VLESS 和 SS 访问 myip.ipip.net 的结果，应为「中国 上海」）、`links.txt` 和两张二维码路径。**拿到后：**
1. 确认 `test` 两条都是中国 IP；不是就别交付，`ssh <name> 'journalctl -u sing-box -n 50'` 查。
2. 用 SendUserFile 把 `qr-vless.png`、`qr-ss.png`、`links.txt` 发给用户（小火箭 Shadowrocket 扫码或复制链接自动识别）。VLESS-Reality 是主力，SS-2022 是备用。
3. 汇报：IP、¥/h、实测出口，提醒「用完说删 <name>」。

`down` 释放实例 → 等释放完 → 删安全组、删 ssh 密钥对 → 去掉 `~/.ssh/config` 里的 `# >>> china-vless <name>` 块和 known_hosts → 勾掉提醒 → 删状态目录。输出用了几小时、机器费估算（流量费另计）。

## 前置

- 腾讯云密钥：`~/code/.env` 的 `COS_secret_id` / `COS_secret_key`（主账号根密钥，100003521234），或 `TENCENTCLOUD_SECRET_ID/KEY`。按量计费需要账户有余额。
- 本机：`~/.ssh/id_ed25519(.pub)`、`gh`（取 release sha256）、可选 `sing-box`（端到端测试）和 `qrencode`（二维码）。

## 做了哪些选择（别改回去）

- **CVM 按量，不用轻量应用服务器**：轻量只能包月。机型自动挑当前地域最便宜的可售 1–2 核按量机型（上海一般 SA2/BF1，¥0.06/h），流量按 GB 计，带宽上限 100 Mbps。
- **不用 80/443 端口**：国内机房会对 80/443 上未备案的 SNI 做拦截。VLESS 用 20000–39999 随机端口，SS 用 40000–59999 随机端口。
- **sing-box 由服务器自己从 GitHub 镜像拉**（gh-proxy.com → ghproxy.net → ghfast.top → 直连），再用 GitHub API 给的官方 sha256 校验。**不要从本机 scp 二进制上去**：境外→国内 ssh 大流量约 10 KB/s，还会被断（2026-12-21 实测，东京中转同样被断）。
- Reality 伪装站从服务器上实测选：www.apple.com → www.microsoft.com → gateway.icloud.com，取第一个 TLS1.3+h2 返回 200 的。
- 实测性能（2026-12-21 上海电信）：两条线都约 1.2–1.4 MB/s（~10 Mbps），够 1080p；晚高峰跨境会更慢。

## Common Mistakes

- **`up` 中途失败 → 再跑一次 `cv up <name>`**：已开出机器的会接着装（不重新开机，已装同版本 sing-box 会跳过下载）；想放弃就 `cv down <name>`，清掉已建的密钥、安全组和实例。
- 新版 sing-box 刚发布时镜像还没缓存，gh-proxy.com 只有 ~170 KB/s（缓存后 10 MB/s）。脚本按「低于 20 KB/s 持续 60 秒才放弃」判断，单个镜像最长等 15 分钟，慢不等于坏，别急着中断。
- 脚本会自动去掉 `NODE_USE_ENV_PROXY`（machine-setup/proxy.sh 设的），否则 fetch 走本机 7897 代理，连腾讯云 API 超时。取 GitHub release 时依次试直连和代理。
- 同名已存在会拒绝 `up`：先 `down`，或换名字。
- 想要非上海：`--region ap-guangzhou` / `ap-beijing` 等。香港不是大陆出口，解决不了版权区问题。
