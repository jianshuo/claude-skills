---
name: wjs-setup-china-vless
description: Use when 王建硕 is abroad and wants a temporary mainland-China exit (回国 VPN) for his phone/Mac — spins up an hourly-billed Tencent Cloud CVM (default 上海), installs sing-box with VLESS-Reality + Shadowsocks-2022, verifies a China exit IP end-to-end, hands back Shadowrocket QR codes/links; can also turn this Mac into a Wi-Fi gateway/router so an iPhone exits from China with no VPN on the phone (for apps that detect VPN); and tears everything down when done. Triggers — "开个回国VPN", "国内开个vless", "开一台国内代理", "把电脑当router", "网关方案", "A方案", "App检测到VPN", "iPhone连回上海", "删 yh", "关掉回国VPN", "回国节点还在吗", "/wjs-setup-china-vless".
---

# wjs-setup-china-vless

人在国外，要一个**中国大陆出口 IP**（国内 App、视频版权区、国内站点）。按小时开一台腾讯云 CVM 跑 sing-box，用完就删，不留常驻机。

手机有两种接法：

| 接法 | 手机上 | 什么时候用 |
|---|---|---|
| **扫码** | 装小火箭，开 VPN | 默认，最省事，人和 Mac 可以不在一起 |
| **网关** | 什么都不装，只改 Wi-Fi 的 IP 设置 | App 能检测到手机开着 VPN；手机和 Mac 在同一个 Wi-Fi |

## Core Principle

**按量开、用完删、状态落盘。** 每台机器的实例/安全组/密钥 ID 和节点凭据都写在 `~/.config/china-vless/<name>/state.json`，`down` 只靠这份状态清理，不靠记忆。开机同时往提醒事项「收件箱」加一条删机提醒，`down` 时自动勾掉——忘删就一直扣钱。

## Workflow

脚本：`node ~/.claude/skills/wjs-setup-china-vless/scripts/china-vless.mjs`（下文简称 `cv`）

| 用户说 | 做 |
|---|---|
| 开 / 开个回国 VPN（没给名字默认 `yh`） | `cv up <name> [--region ap-shanghai]`（约 3–5 分钟）|
| 把电脑当 router / 网关方案 / App 还是检测到 VPN | `cv up`，再走下面「网关」一节 |
| 删 X / 关掉 / 用完了 | `cv down <name>`（开着网关的先关网关）|
| 还在吗 / 花了多少 | `cv status` |
| 再发一次二维码 | `cv links <name>` |

`up` 和 `down` 都可能超过 2 分钟，用后台任务跑。

`up` 结束输出 JSON：IP、机型、¥/h、端口、`test`（本机分别经 VLESS 和 SS 访问 myip.ipip.net 的结果，应为「中国 上海」）、`links.txt` 和两张二维码路径。**拿到后：**
1. 确认 `test` 两条都是中国 IP；不是就别交付，`ssh <name> 'journalctl -u sing-box -n 50'` 查。
2. 用 SendUserFile 把 `qr-vless.png`、`qr-ss.png`、`links.txt` 发给用户（小火箭 Shadowrocket 扫码或复制链接自动识别）。VLESS-Reality 是主力，SS-2022 是备用。走网关方案就不用发二维码。
3. 汇报：IP、¥/h、实测出口，提醒「用完说删 <name>」。

`down` 释放实例 → 等释放完 → 删安全组、删 ssh 密钥对 → 去掉 `~/.ssh/config` 里的 `# >>> china-vless <name>` 块和 known_hosts → 勾掉提醒 → 删状态目录。输出用了几小时、机器费估算（流量费另计）。

## 网关：Mac 当 router，手机不开 VPN

iPhone → Mac（pf 把手机的包引进 sing-box 隧道）→ 国内节点。脚本 `~/.claude/skills/wjs-setup-china-vless/scripts/gateway.sh`（下文 `gw`），网卡、网段、节点名都自动识别，换 Wi-Fi 不用改脚本。

1. `cv up` 完成后，自己跑 `gw test`（不用 root）：出口应为中国、UDP DNS 应为「通」；它会提示这个网络有没有 IPv6、`.221–.223` 是否被占用，并打印 iPhone 要填的数字。
2. **请用户在 Mac 的「终端」里运行**（要输开机密码，Claude 代跑不了）：`sudo ~/.claude/skills/wjs-setup-china-vless/scripts/gateway.sh up`
3. 让用户设 iPhone，数字以脚本打印的为准，**每次换网络都不一样，别抄上次的**：
   - 连同一个 Wi-Fi，关蜂窝数据，断开小火箭。
   - 设置 → 无线局域网 → ⓘ：配置 IP 手动（IP `x.x.x.222`，掩码 `255.255.255.0`，路由器填 **Mac 的 IP**）；配置 DNS 手动，只留 `223.5.5.5`。**两处都要点右上角「存储」**；关「限制 IP 地址跟踪」。
   - 关开一次 Wi-Fi，划掉 Safari 重开，访问 `myip.ipip.net`。
4. 用户说结果后跑 `gw status` 核对：应看到来自 `.222` 的连接数。

| Safari 显示 | 原因 | 做 |
|---|---|---|
| 中国 | 成了 | 彻底关掉目标 App 再开 |
| 仍是国外 | 手机没走网关：手动设置没存上、填成了原路由器、蜂窝没关 | `gw status` 看不到新连接即可确认；`arp -an` 看手机是否还在用旧 IP；让用户重填并「存储」 |
| 打不开 | 隧道断了（有意断网防漏），或 Wi-Fi 不许设备互访 | 看 `~/.config/china-gateway/gw.log` |

**收尾顺序**：iPhone 的 IP、DNS 改回「自动」→ 用户运行 `sudo …/gateway.sh down` → `cv down <name>`。顺序反了手机会没网。

**网关解决不了的**（先跟用户说清楚）：定位、SIM 卡、时区、App Store 地区、账号；以及出口是**机房 IP**，有的 App 不认。App 仍检测到时，先问是哪个 App、提示原话是什么。

使用期间 Mac 别合盖、插着电源；重启或换 Wi-Fi 后要重新 `up`。Mac 自己的流量不受影响。

## 前置

- 腾讯云密钥：`~/code/.env` 的 `COS_secret_id` / `COS_secret_key`，或 `TENCENTCLOUD_SECRET_ID/KEY`。按量计费需要账户有余额。
- 本机：`~/.ssh/id_ed25519(.pub)`、`gh`（取 release sha256）、可选 `sing-box`（端到端测试；网关方案必须有）和 `qrencode`（二维码）。

## 做了哪些选择（别改回去）

- **CVM 按量，不用轻量应用服务器**：轻量只能包月。机型自动挑当前地域最便宜的可售 1–2 核按量机型（上海一般 SA2/BF1，¥0.06/h），流量按 GB 计，带宽上限 100 Mbps。
- **不用 80/443 端口**：国内机房会对 80/443 上未备案的 SNI 做拦截。VLESS 用 20000–39999 随机端口，SS 用 40000–59999 随机端口。
- **sing-box 由服务器自己从 GitHub 镜像拉**（gh-proxy.com → ghproxy.net → ghfast.top → 直连），再用 GitHub API 给的官方 sha256 校验。**不要从本机 scp 二进制上去**：境外→国内 ssh 大流量约 10 KB/s，还会被断（2026-12-21 实测，东京中转同样被断）。
- Reality 伪装站从服务器上实测选：www.apple.com → www.microsoft.com → gateway.icloud.com，取第一个 TLS1.3+h2 返回 200 的。
- 实测性能（2026-12-21 上海电信）：两条线都约 1.2–1.4 MB/s（~10 Mbps），够 1080p；晚高峰跨境会更慢。
- **网关用同一 Wi-Fi + 手动网关，不用 macOS「互联网共享」**：Mac 一般不能用同一块 Wi-Fi 边上网边开热点，共享得另插网线。
- **网关只引 `.221–.223` 三个 IP，不开 sing-box 的 `auto_route`**：Mac 自己照常上网。规则放在 `com.apple/` 的 pf anchor 里，不改 `/etc/pf.conf`。
- **断网保护**：第二条 pf 规则禁止手机的包从物理网卡直接出去；关闭时先关转发、再撤规则。别删，否则隧道一断就漏真实地址。

## Common Mistakes

- **`up` 中途失败 → 再跑一次 `cv up <name>`**：已开出机器的会接着装（不重新开机，已装同版本 sing-box 会跳过下载）；想放弃就 `cv down <name>`，清掉已建的密钥、安全组和实例。
- 新版 sing-box 刚发布时镜像还没缓存，gh-proxy.com 只有 ~170 KB/s（缓存后 10 MB/s）。脚本按「低于 20 KB/s 持续 60 秒才放弃」判断，单个镜像最长等 15 分钟，慢不等于坏，别急着中断。
- 脚本会自动去掉 `NODE_USE_ENV_PROXY`（machine-setup/proxy.sh 设的），否则 fetch 走本机 7897 代理，连腾讯云 API 超时。取 GitHub release 时依次试直连和代理。
- 同名已存在会拒绝 `up`：先 `down`，或换名字。每次 `up` 的 IP、端口、密码都是新的，手机要重新扫码；网关要重新 `up`。
- 想要非上海：`--region ap-guangzhou` / `ap-beijing` 等。香港不是大陆出口，解决不了版权区问题。
- **扫码连上了 App 仍说在国外**：先查小火箭「全局路由」是不是「配置」，那会让国内网站直连、暴露境外 IP，要改成「代理」。
- 服务器日志里 VLESS 报 `flow mismatch … got none` 是客户端没带 flow，让用户换 SS 节点试。
- 网关开着时，从 Mac ping `.222` 不通是正常的（手机的回包也被引进隧道），别据此判断手机不在线。
- **IPv6 会漏**：网关只管 IPv4。`gw test` 提示有 IPv6 时，要么关掉路由器的 IPv6，要么改用扫码。
