#!/bin/bash
# 把这台 Mac 变成 iPhone 的网关：iPhone -> Mac(pf route-to utun99) -> sing-box -> 国内节点。
# 手机上不装也不开 VPN。只影响固定的三个手机 IP，Mac 自己的上网方式不变，不改任何系统配置文件。
# 用法：gateway.sh test [节点名]        不用 root，先测通 Mac 到节点（TCP + UDP DNS）
#       sudo gateway.sh up [节点名]     启动，并打印 iPhone 要填的数字
#       sudo gateway.sh down            关闭并还原
#       gateway.sh status
set -u
U="${SUDO_USER:-$(id -un)}"; UH="$(eval echo "~$U")"
NODES="${CHINA_VLESS_DIR:-$UH/.config/china-vless}"; D="${GATEWAY_DIR:-$UH/.config/china-gateway}"
A="com.apple/250.chinagw"; TUN=utun99; PORT=17999
SB="$(command -v sing-box || ls /opt/homebrew/bin/sing-box /usr/local/bin/sing-box 2>/dev/null | head -1)"
CMD="${1:-}"; NAME="${2:-}"
IF="$(route -n get default 2>/dev/null | awk '/interface:/{print $2}')"
ME="$(ipconfig getifaddr "${IF:-en0}" 2>/dev/null)"; N="${ME%.*}"
PHONES="${N}.221, ${N}.222, ${N}.223"

root(){ [ "$(id -u)" = 0 ] || { echo "请用 sudo 运行"; exit 1; }; }
alive(){ [ -f "$D/pid" ] && ps -p "$(cat "$D/pid")" -o command= 2>/dev/null | grep -qF "$D/run.json"; }
pick(){
  [ -n "$SB" ] || { echo "没装 sing-box：brew install sing-box"; exit 1; }
  if [ -z "$NAME" ]; then
    set -- "$NODES"/*/links.txt
    [ $# = 1 ] && [ -f "$1" ] || { echo "没有节点或不止一个，请写明节点名"; exit 1; }
    NAME="$(basename "$(dirname "$1")")"
  fi
  LINKS="$NODES/$NAME/links.txt"; [ -f "$LINKS" ] || { echo "找不到节点 ${NAME}，先 up 一台"; exit 1; }
}
genconf(){ # $1=run|test
  mkdir -p "$D"; chmod 700 "$D"
  /usr/bin/python3 -I - "$1" "$LINKS" "$D/$1.json" "$TUN" "$PORT" <<'P'
import sys,json,os
from urllib.parse import urlsplit,parse_qs
mode,links,path,tun,port=sys.argv[1:]
u=urlsplit(next(l for l in open(links).read().split() if l.startswith("vless://")))
q={k:v[0] for k,v in parse_qs(u.query).items()}
out={"type":"vless","tag":"cn","server":u.hostname,"server_port":u.port,"uuid":u.username,"flow":q["flow"],"packet_encoding":"xudp",
 "tls":{"enabled":True,"server_name":q["sni"],"utls":{"enabled":True,"fingerprint":q.get("fp","chrome")},
        "reality":{"enabled":True,"public_key":q["pbk"],"short_id":q["sid"]}}}
ins=[{"type":"mixed","tag":"mix","listen":"127.0.0.1","listen_port":int(port)}]
if mode=="run":
    ins.insert(0,{"type":"tun","tag":"tun","interface_name":tun,"address":["172.19.99.1/30"],"mtu":1500,"auto_route":False,"stack":"gvisor"})
fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600)
os.write(fd,json.dumps({"log":{"level":"info","timestamp":True},"inbounds":ins,"outbounds":[out],"route":{"final":"cn"}},indent=1).encode());os.close(fd)
P
  [ $? = 0 ] && "$SB" check -c "$D/$1.json" || { echo "配置有误"; exit 1; }
}
rules(){ cat <<R
pass in quick on $IF route-to ($TUN 172.19.99.2) inet from { $PHONES } to any no state
block drop out quick on $IF inet from { $PHONES } to any
R
}
exitip(){ curl -s -m 12 -x "http://127.0.0.1:$PORT" http://myip.ipip.net; }
stop(){
  # 先关转发，再撤规则，避免中间漏流量
  [ -f "$D/fwd.old" ] && sysctl -w net.inet.ip.forwarding="$(cat "$D/fwd.old")" >/dev/null && rm -f "$D/fwd.old"
  [ -f "$D/redir.old" ] && sysctl -w net.inet.ip.redirect="$(cat "$D/redir.old")" >/dev/null && rm -f "$D/redir.old"
  pfctl -a "$A" -F rules 2>/dev/null
  [ -s "$D/pftoken" ] && pfctl -X "$(cat "$D/pftoken")" 2>/dev/null; rm -f "$D/pftoken"
  alive && kill "$(cat "$D/pid")"; rm -f "$D/pid" "$D/run.json"
  [ -f "$D/caf.pid" ] && ps -p "$(cat "$D/caf.pid")" -o command= | grep -q caffeinate && kill "$(cat "$D/caf.pid")"; rm -f "$D/caf.pid"
}
phone(){ cat <<T
iPhone：设置 → 无线局域网 → 当前 Wi-Fi 的 ⓘ
  配置 IP  手动    IP 地址 ${N}.222（第二台 .221，第三台 .223）
  子网掩码 255.255.255.0    路由器 ${ME}
  配置 DNS 手动    只留 223.5.5.5
T
}

case "$CMD" in
test) pick; genconf test
  "$SB" run -c "$D/test.json" >"$D/test.log" 2>&1 & P=$!; sleep 2
  echo "出口：$(exitip)"
  /usr/bin/python3 -I - "$PORT" <<'P'
import socket,struct,sys
p=int(sys.argv[1])
try:
    t=socket.create_connection(("127.0.0.1",p),5);t.sendall(b"\5\1\0");t.recv(2);t.sendall(b"\5\3\0\1"+bytes(6));r=t.recv(64)
    u=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);u.settimeout(8)
    u.sendto(b"\0\0\0\1"+socket.inet_aton("223.5.5.5")+struct.pack("!H",53)+b"\x12\x34\1\0\0\1\0\0\0\0\0\0\5baidu\3com\0\0\1\0\1",("127.0.0.1",struct.unpack("!H",r[8:10])[0]))
    u.recv(2048);print("UDP DNS：通")
except Exception as e:print("UDP DNS：不通",e)
P
  kill $P; rm -f "$D/test.json"
  curl -6 -s -m 5 --noproxy '*' -o /dev/null https://api6.ipify.org && echo "⚠️ 这个网络有 IPv6：手机的 IPv6 流量不经过网关，会漏出真实地址"
  for i in 221 222 223; do ping -c1 -t1 "${N}.$i" >/dev/null 2>&1 && echo "⚠️ ${N}.$i 已被占用（除非就是那台手机）"; done
  phone;;
up) root; alive && { echo "已经在跑"; phone; exit 0; }
  [ -n "$ME" ] || { echo "这台 Mac 没连上网"; exit 1; }
  [ "$(ipconfig getoption "$IF" subnet_mask)" = 255.255.255.0 ] || echo "⚠️ 子网掩码不是 255.255.255.0，下面的数字可能要改"
  pick; genconf run
  nohup "$SB" run -c "$D/run.json" >"$D/gw.log" 2>&1 & echo $! >"$D/pid"
  for i in $(seq 20); do ifconfig "$TUN" >/dev/null 2>&1 && break; sleep 0.25; done
  ifconfig "$TUN" >/dev/null 2>&1 || { echo "隧道没起来："; tail -5 "$D/gw.log"; stop; exit 1; }
  rules >"$D/pf.rules"
  pfctl -a "$A" -f "$D/pf.rules" 2>&1 | grep -iE 'error|syntax' && { stop; exit 1; }
  pfctl -E 2>&1 | awk '/Token/{print $NF}' >"$D/pftoken"
  sysctl -n net.inet.ip.forwarding >"$D/fwd.old"; sysctl -n net.inet.ip.redirect >"$D/redir.old"
  sysctl -w net.inet.ip.redirect=0 net.inet.ip.forwarding=1 >/dev/null
  nohup caffeinate -is >/dev/null 2>&1 & echo $! >"$D/caf.pid"
  chmod 644 "$D/gw.log"
  echo "网关已启动（节点 ${NAME}）。出口：$(exitip)"; phone;;
down) root; stop; echo "网关已关，网络设置已还原。iPhone 记得把 IP 和 DNS 改回「自动」";;
status) if alive; then echo "运行中"; else echo "没在跑"; fi
  sysctl net.inet.ip.forwarding
  [ -f "$D/gw.log" ] && { echo "手机连接数："; sed 's/\x1b\[[0-9;]*m//g' "$D/gw.log" | grep 'inbound/tun.*from' | grep -oE 'from [0-9.]+' | sort | uniq -c; };;
rules) rules;;
*) sed -n '2,8p' "$0"; exit 1;;
esac
