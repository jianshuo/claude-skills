#!/usr/bin/env node
// china-vless：腾讯云国内按量 CVM 上一键开/关 sing-box（VLESS-Reality + Shadowsocks-2022）回国代理。
//
//   node china-vless.mjs up     <name> [--region ap-shanghai] [--bw 100] [--no-reminder]
//   node china-vless.mjs down   <name>
//   node china-vless.mjs status [name]
//   node china-vless.mjs links  <name>
//
// 凭据：环境变量 TENCENTCLOUD_SECRET_ID/KEY，否则读 ~/code/.env 的 COS_secret_id/COS_secret_key。
// 状态：~/.config/china-vless/<name>/（state.json 0600、links.txt、qr-*.png）。
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, spawn, execFileSync } from 'node:child_process';

// 腾讯云 API 必须直连：NODE_USE_ENV_PROXY=1（machine-setup/proxy.sh 会设）让 fetch 走本机代理，连 tencentcloudapi 超时。
// 去掉它重跑自己；gh/curl 等子进程仍继承 HTTPS_PROXY。
if (process.env.NODE_USE_ENV_PROXY) {
  const env = { ...process.env };
  delete env.NODE_USE_ENV_PROXY;
  process.exit(spawnSync(process.execPath, process.argv.slice(1), { env, stdio: 'inherit' }).status ?? 1);
}

const HOME = os.homedir();
const STATE_ROOT = path.join(HOME, '.config/china-vless');
const SSH_CONFIG = path.join(HOME, '.ssh/config');
const SSH_KEY = path.join(HOME, '.ssh/id_ed25519');
const MIRRORS = ['https://gh-proxy.com/', 'https://ghproxy.net/', 'https://ghfast.top/', ''];
const REALITY_TARGETS = ['www.apple.com', 'www.microsoft.com', 'gateway.icloud.com'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.error('›', ...a);
const die = (m) => { console.error('✗', m); process.exit(1); };

// ---------- 凭据 ----------
function loadEnvFile(f) {
  const out = {};
  if (!fs.existsSync(f)) return out;
  for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
  return out;
}
const dotenv = loadEnvFile(path.join(HOME, 'code/.env'));
const SECRET_ID = process.env.TENCENTCLOUD_SECRET_ID || dotenv.COS_secret_id;
const SECRET_KEY = process.env.TENCENTCLOUD_SECRET_KEY || dotenv.COS_secret_key;

// ---------- 腾讯云 API（TC3-HMAC-SHA256） ----------
const VERSIONS = { cvm: '2017-03-12', vpc: '2017-03-12' };
async function tc(service, region, action, payload = {}) {
  if (!SECRET_ID || !SECRET_KEY) die('缺腾讯云密钥（TENCENTCLOUD_SECRET_ID/KEY 或 ~/code/.env 的 COS_secret_id/key）');
  const host = `${service}.tencentcloudapi.com`;
  const body = JSON.stringify(payload);
  const ts = Math.floor(Date.now() / 1000);
  const date = new Date(ts * 1000).toISOString().slice(0, 10);
  const sha = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
  const hm = (k, s, hex) => crypto.createHmac('sha256', k).update(s, 'utf8').digest(hex ? 'hex' : undefined);
  const ch = `content-type:application/json; charset=utf-8\nhost:${host}\nx-tc-action:${action.toLowerCase()}\n`;
  const sh = 'content-type;host;x-tc-action';
  const scope = `${date}/${service}/tc3_request`;
  const sts = `TC3-HMAC-SHA256\n${ts}\n${scope}\n${sha(`POST\n/\n\n${ch}\n${sh}\n${sha(body)}`)}`;
  const kSign = hm(hm(hm(`TC3${SECRET_KEY}`, date), service), 'tc3_request');
  const res = await fetch(`https://${host}/`, {
    method: 'POST',
    headers: {
      Authorization: `TC3-HMAC-SHA256 Credential=${SECRET_ID}/${scope}, SignedHeaders=${sh}, Signature=${hm(kSign, sts, true)}`,
      'Content-Type': 'application/json; charset=utf-8',
      'X-TC-Action': action, 'X-TC-Timestamp': String(ts), 'X-TC-Version': VERSIONS[service], 'X-TC-Region': region,
    },
    body,
  });
  const r = (await res.json()).Response;
  if (r.Error) { const e = new Error(`${action}: ${r.Error.Code} ${r.Error.Message}`); e.code = r.Error.Code; throw e; }
  return r;
}

// ---------- 状态 ----------
const stateDir = (name) => path.join(STATE_ROOT, name);
const stateFile = (name) => path.join(stateDir(name), 'state.json');
function loadState(name) {
  const f = stateFile(name);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}
function saveState(name, st) {
  fs.mkdirSync(stateDir(name), { recursive: true, mode: 0o700 });
  fs.writeFileSync(stateFile(name), JSON.stringify(st, null, 2), { mode: 0o600 });
}

// ---------- ssh ----------
function ssh(host, cmd, { input, timeout = 600000, check = true } = {}) {
  const r = spawnSync('ssh', ['-o', 'ConnectTimeout=15', '-o', 'BatchMode=yes', host, cmd],
    { input, encoding: 'utf8', timeout, maxBuffer: 1 << 26 });
  if (check && r.status !== 0) die(`ssh ${host} 失败（${r.status}）：${(r.stderr || '').slice(-800)}`);
  return r;
}
function sshConfigSet(name, ip) {
  const begin = `# >>> china-vless ${name}`, end = `# <<< china-vless ${name}`;
  let txt = fs.existsSync(SSH_CONFIG) ? fs.readFileSync(SSH_CONFIG, 'utf8') : '';
  txt = txt.replace(new RegExp(`\\n?${begin}[\\s\\S]*?${end}\\n?`), '\n');
  if (ip) txt = txt.replace(/\n*$/, '\n') + `\n${begin}\nHost ${name}\n    HostName ${ip}\n    User ubuntu\n    IdentityFile ${SSH_KEY}\n    IdentitiesOnly yes\n${end}\n`;
  fs.writeFileSync(SSH_CONFIG, txt);
}
const forgetHost = (ip) => spawnSync('ssh-keygen', ['-R', ip], { stdio: 'ignore' });

// ---------- 提醒事项（macOS，尽力而为） ----------
function reminder(op, name, body = '') {
  if (process.platform !== 'darwin') return;
  const title = `删除 china-vless 临时机 ${name}（按小时计费）`;
  const script = op === 'add'
    ? `tell application "Reminders" to make new reminder at end of reminders of list "收件箱" with properties {name:${JSON.stringify(title)}, body:${JSON.stringify(body)}}`
    : `tell application "Reminders" to set completed of (every reminder of list "收件箱" whose name is ${JSON.stringify(title)} and completed is false) to true`;
  spawnSync('osascript', ['-e', script], { stdio: 'ignore', timeout: 20000 });
}

// ---------- sing-box release ----------
function latestRelease() {
  // 本机代理时好时坏、直连 GitHub 也可能慢：直连/代理 × gh/curl 轮流试
  const noProxy = { ...process.env };
  for (const k of ['HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'all_proxy']) delete noProxy[k];
  const api = 'repos/SagerNet/sing-box/releases/latest';
  const tries = [
    ['gh', ['api', api], noProxy], ['gh', ['api', api], process.env],
    ['curl', ['-fsSL', '-m', '90', `https://api.github.com/${api}`], noProxy], ['curl', ['-fsSL', '-m', '90', `https://api.github.com/${api}`], process.env],
  ];
  for (const [bin, args, env] of tries) {
    const r = spawnSync(bin, args, { env, encoding: 'utf8', timeout: 100000, maxBuffer: 1 << 24 });
    if (r.status !== 0) { log(`  ${bin}${env === noProxy ? '（直连）' : '（代理）'} 取 release 失败`); continue; }
    try {
      const j = JSON.parse(r.stdout);
      const a = j.assets.find((x) => /linux-amd64\.tar\.gz$/.test(x.name));
      if (a?.digest?.startsWith('sha256:')) return { tag: j.tag_name, file: a.name, sha256: a.digest.slice(7) };
    } catch {}
  }
  die('拿不到 sing-box release 的 sha256 digest（GitHub API 直连和代理都失败）');
}

// ---------- 凭据生成 ----------
function genCreds() {
  const { privateKey, publicKey } = crypto.generateKeyPairSync('x25519');
  return {
    uuid: crypto.randomUUID(),
    realityPrivate: privateKey.export({ format: 'jwk' }).d,
    realityPublic: publicKey.export({ format: 'jwk' }).x,
    shortId: crypto.randomBytes(8).toString('hex'),
    ssPassword: crypto.randomBytes(16).toString('base64'),
    vlessPort: 20000 + crypto.randomInt(20000),
    ssPort: 40000 + crypto.randomInt(20000),
  };
}
function serverConfig(c, sni) {
  return {
    log: { level: 'warn' },
    inbounds: [
      { type: 'vless', tag: 'vless-in', listen: '::', listen_port: c.vlessPort,
        users: [{ uuid: c.uuid, flow: 'xtls-rprx-vision' }],
        tls: { enabled: true, server_name: sni,
          reality: { enabled: true, handshake: { server: sni, server_port: 443 }, private_key: c.realityPrivate, short_id: [c.shortId] } } },
      { type: 'shadowsocks', tag: 'ss-in', listen: '::', listen_port: c.ssPort, method: '2022-blake3-aes-128-gcm', password: c.ssPassword },
    ],
    outbounds: [{ type: 'direct', tag: 'direct' }],
  };
}
function links(st) {
  const c = st.creds;
  const vless = `vless://${c.uuid}@${st.ip}:${c.vlessPort}?encryption=none&flow=xtls-rprx-vision&security=reality&sni=${st.sni}&fp=chrome&pbk=${c.realityPublic}&sid=${c.shortId}&type=tcp#${st.name}-vless`;
  const ss = `ss://${Buffer.from(`2022-blake3-aes-128-gcm:${c.ssPassword}`).toString('base64')}@${st.ip}:${c.ssPort}#${st.name}-ss`;
  return { vless, ss };
}
function writeLinks(st) {
  const { vless, ss } = links(st);
  const dir = stateDir(st.name);
  fs.writeFileSync(path.join(dir, 'links.txt'), `${vless}\n${ss}\n`, { mode: 0o600 });
  const qr = spawnSync('which', ['qrencode']).status === 0;
  if (qr) {
    spawnSync('qrencode', ['-s', '8', '-m', '2', '-o', path.join(dir, 'qr-vless.png'), vless]);
    spawnSync('qrencode', ['-s', '8', '-m', '2', '-o', path.join(dir, 'qr-ss.png'), ss]);
  }
  return { vless, ss, dir, qr };
}

// ---------- 本机端到端测试 ----------
async function localTest(st) {
  if (spawnSync('which', ['sing-box']).status !== 0) return { skipped: '本机没装 sing-box' };
  const c = st.creds;
  const cfg = {
    log: { level: 'error' },
    inbounds: [
      { type: 'mixed', tag: 'm1', listen: '127.0.0.1', listen_port: 17991 },
      { type: 'mixed', tag: 'm2', listen: '127.0.0.1', listen_port: 17992 },
    ],
    outbounds: [
      { type: 'vless', tag: 'vless', server: st.ip, server_port: c.vlessPort, uuid: c.uuid, flow: 'xtls-rprx-vision',
        tls: { enabled: true, server_name: st.sni, utls: { enabled: true, fingerprint: 'chrome' }, reality: { enabled: true, public_key: c.realityPublic, short_id: c.shortId } } },
      { type: 'shadowsocks', tag: 'ss', server: st.ip, server_port: c.ssPort, method: '2022-blake3-aes-128-gcm', password: c.ssPassword },
      { type: 'direct', tag: 'direct' },
    ],
    route: { rules: [{ inbound: 'm1', outbound: 'vless' }, { inbound: 'm2', outbound: 'ss' }], final: 'direct' },
  };
  const f = path.join(os.tmpdir(), `china-vless-client-${process.pid}.json`);
  fs.writeFileSync(f, JSON.stringify(cfg), { mode: 0o600 });
  const p = spawn('sing-box', ['run', '-c', f], { stdio: 'ignore' });
  await sleep(2500);
  const probe = (port) => {
    const r = spawnSync('curl', ['-s', '-m', '25', '-x', `socks5h://127.0.0.1:${port}`, 'https://myip.ipip.net'], { encoding: 'utf8' });
    return (r.stdout || '').trim() || `失败(${r.status})`;
  };
  const out = { vless: probe(17991), ss: probe(17992) };
  p.kill(); fs.rmSync(f, { force: true });
  return out;
}

// ---------- up ----------
async function up(name, opts) {
  const region = opts.region || 'ap-shanghai';
  const old = loadState(name);
  if (old?.done) die(`${name} 已在跑（${old.instanceId} ${old.ip}）。要重建先 down；要二维码用 links。`);
  if (old?.ip) { log(`${name} 上次没装完，接着 ${old.instanceId} ${old.ip} 继续…`); return provision(old, opts); }
  if (old) die(`${name} 有半截状态（没开出机器），先 down ${name} 清掉再 up`);
  const st = { name, region, createdAt: new Date().toISOString() };

  log('查最便宜的按量机型…');
  const q = await tc('cvm', region, 'DescribeZoneInstanceConfigInfos', { Filters: [{ Name: 'instance-charge-type', Values: ['POSTPAID_BY_HOUR'] }] });
  const types = q.InstanceTypeQuotaSet
    .filter((x) => x.Status === 'SELL' && x.Cpu >= 1 && x.Cpu <= 2 && x.Memory >= 1 && x.Memory <= 4 && x.Price?.UnitPrice)
    .sort((a, b) => a.Price.UnitPrice - b.Price.UnitPrice || a.Memory - b.Memory);
  if (!types.length) die(`${region} 没有可售按量机型`);

  const imgs = await tc('cvm', region, 'DescribeImages', { Filters: [{ Name: 'image-type', Values: ['PUBLIC_IMAGE'] }, { Name: 'platform', Values: ['Ubuntu'] }], Limit: 100 });
  const img = imgs.ImageSet.find((i) => i.ImageName === 'Ubuntu Server 24.04 LTS 64bit')
    || imgs.ImageSet.find((i) => /24\.04 LTS 64bit$/.test(i.ImageName) && i.Architecture === 'x86_64');
  if (!img) die('找不到 Ubuntu 24.04 公共镜像');

  log('导入 ssh 公钥、建安全组…');
  const kn = `cv_${name.replace(/[^A-Za-z0-9]/g, '')}_${Date.now() % 1e6}`.slice(0, 25);
  st.keyId = (await tc('cvm', region, 'ImportKeyPair', { KeyName: kn, ProjectId: 0, PublicKey: fs.readFileSync(`${SSH_KEY}.pub`, 'utf8').trim() })).KeyId;
  saveState(name, st);
  st.creds = genCreds();
  const c = st.creds;
  const rule = (Protocol, Port) => ({ Protocol, Port: String(Port), CidrBlock: '0.0.0.0/0', Action: 'ACCEPT' });
  st.sgId = (await tc('vpc', region, 'CreateSecurityGroupWithPolicies', {
    GroupName: `china-vless-${name}`, GroupDescription: 'china-vless temp',
    SecurityGroupPolicySet: {
      Ingress: [rule('TCP', 22), rule('TCP', c.vlessPort), rule('TCP', c.ssPort), rule('UDP', c.ssPort), { Protocol: 'ICMP', CidrBlock: '0.0.0.0/0', Action: 'ACCEPT' }],
      Egress: [{ Protocol: 'ALL', CidrBlock: '0.0.0.0/0', Action: 'ACCEPT' }],
    },
  })).SecurityGroup.SecurityGroupId;
  saveState(name, st);

  log('开机…');
  let lastErr;
  outer: for (const t of types.slice(0, 8)) {
    for (const disk of ['CLOUD_BSSD', 'CLOUD_PREMIUM', 'CLOUD_SSD']) {
      try {
        const r = await tc('cvm', region, 'RunInstances', {
          InstanceChargeType: 'POSTPAID_BY_HOUR', Placement: { Zone: t.Zone, ProjectId: 0 }, InstanceType: t.InstanceType,
          ImageId: img.ImageId, SystemDisk: { DiskType: disk, DiskSize: 20 },
          InternetAccessible: { InternetChargeType: 'TRAFFIC_POSTPAID_BY_HOUR', InternetMaxBandwidthOut: Number(opts.bw || 100), PublicIpAssigned: true },
          InstanceName: name, HostName: name.replace(/[^A-Za-z0-9-]/g, '-'), LoginSettings: { KeyIds: [st.keyId] },
          SecurityGroupIds: [st.sgId], InstanceCount: 1,
          TagSpecification: [{ ResourceType: 'instance', Tags: [{ Key: 'purpose', Value: 'china-vless' }] }],
        });
        Object.assign(st, { instanceId: r.InstanceIdSet[0], zone: t.Zone, instanceType: t.InstanceType, pricePerHour: t.Price.UnitPrice, disk });
        saveState(name, st);
        break outer;
      } catch (e) { lastErr = e; log(`  ${t.Zone} ${t.InstanceType} ${disk} 不行：${e.code}`); }
    }
  }
  if (!st.instanceId) die(`开机失败：${lastErr?.message}（已建的密钥/安全组请 down ${name} 清理）`);
  log(`${st.instanceId} ${st.instanceType} @${st.zone} ¥${st.pricePerHour}/h，等公网 IP…`);
  for (let i = 0; i < 60 && !st.ip; i++) {
    const d = (await tc('cvm', region, 'DescribeInstances', { InstanceIds: [st.instanceId] })).InstanceSet[0];
    if (d?.InstanceState === 'RUNNING' && d.PublicIpAddresses?.length) st.ip = d.PublicIpAddresses[0];
    else await sleep(5000);
  }
  if (!st.ip) die('实例 5 分钟没起来');
  saveState(name, st);
  forgetHost(st.ip);
  sshConfigSet(name, st.ip);
  if (!opts.noReminder) reminder('add', name, `跟 Claude 说「删 ${name}」或 node ~/.claude/skills/wjs-setup-china-vless/scripts/china-vless.mjs down ${name}`);
  return provision(st, opts);
}

// ---------- 装 sing-box（可重入：up 中途失败后再 up 会走到这里） ----------
async function provision(st, opts) {
  const { name, region } = st;
  const c = st.creds;

  log(`等 ssh（${st.ip}）…`);
  for (let i = 0; i < 40; i++) {
    const r = spawnSync('ssh', ['-o', 'ConnectTimeout=8', '-o', 'BatchMode=yes', '-o', 'StrictHostKeyChecking=accept-new', name, 'true'], { stdio: 'ignore' });
    if (r.status === 0) break;
    if (i === 39) die('ssh 一直连不上');
    await sleep(5000);
  }

  log('选 Reality 伪装站…');
  const probe = ssh(name, `for h in ${REALITY_TARGETS.join(' ')}; do c=$(curl -so /dev/null -m 8 --tlsv1.3 --http2 -w '%{http_code}' https://$h/); [ "$c" = 200 ] && { echo $h; break; }; done`, { check: false });
  st.sni = (probe.stdout || '').trim() || REALITY_TARGETS[0];

  const rel = st.release || (st.release = latestRelease());
  st.singBox = rel.tag;
  saveState(name, st);
  log(`服务器经国内可达的 GitHub 镜像拉 sing-box ${rel.tag}（sha256 校验）…`);
  const install = `set -e; cd /tmp; ok=
if /usr/local/bin/sing-box version 2>/dev/null | grep -q 'version ${rel.tag.replace(/^v/, '')}$'; then echo 'already installed'; ok=skip; fi
[ "$ok" = skip ] || {
for m in ${MIRRORS.map((m) => `'${m}'`).join(' ')}; do
  if curl -fsL --connect-timeout 15 --speed-limit 20000 --speed-time 60 -m 900 -o sb.tgz "\${m}https://github.com/SagerNet/sing-box/releases/download/${rel.tag}/${rel.file}" && [ "$(sha256sum sb.tgz | cut -d' ' -f1)" = "${rel.sha256}" ]; then ok=1; echo "via \${m:-github}"; break; fi
done
[ -n "$ok" ] || { echo 'all mirrors failed'; exit 1; }
tar xzf sb.tgz; sudo install -m755 sing-box-*-linux-amd64/sing-box /usr/local/bin/sing-box; }
sudo mkdir -p /etc/sing-box
printf '%s\\n' '[Unit]' 'Description=sing-box' 'After=network-online.target' '[Service]' 'ExecStart=/usr/local/bin/sing-box run -c /etc/sing-box/config.json' 'Restart=always' 'RestartSec=3' 'LimitNOFILE=65535' '[Install]' 'WantedBy=multi-user.target' | sudo tee /etc/systemd/system/sing-box.service >/dev/null`;
  const ir = ssh(name, install, { timeout: 3600000 });
  log(`  ${ir.stdout.trim()}`);
  saveState(name, st);
  ssh(name, 'sudo tee /etc/sing-box/config.json >/dev/null && sudo chmod 600 /etc/sing-box/config.json && sudo sing-box check -c /etc/sing-box/config.json && sudo systemctl daemon-reload && sudo systemctl enable --now sing-box && sudo systemctl restart sing-box && sleep 2 && systemctl is-active sing-box',
    { input: JSON.stringify(serverConfig(c, st.sni), null, 1) });

  st.done = true;
  saveState(name, st);
  const out = writeLinks(st);
  log('本机端到端测试…');
  const test = await localTest(st);
  console.log(JSON.stringify({
    ok: true, name, ip: st.ip, region, instanceId: st.instanceId, instanceType: st.instanceType, pricePerHour: st.pricePerHour,
    sni: st.sni, vlessPort: c.vlessPort, ssPort: c.ssPort, singBox: st.singBox, test,
    links: out.dir + '/links.txt', qr: out.qr ? [out.dir + '/qr-vless.png', out.dir + '/qr-ss.png'] : null,
  }, null, 2));
}

// ---------- down ----------
async function down(name) {
  const st = loadState(name);
  if (!st) die(`没有 ${name} 的状态（${stateFile(name)}）`);
  const region = st.region;
  if (st.instanceId) {
    log(`释放 ${st.instanceId}…`);
    try { await tc('cvm', region, 'TerminateInstances', { InstanceIds: [st.instanceId] }); }
    catch (e) { if (!/NotFound|InvalidInstanceId/.test(e.code)) throw e; }
    for (let i = 0; i < 60; i++) {
      const d = await tc('cvm', region, 'DescribeInstances', { InstanceIds: [st.instanceId] }).catch(() => ({ TotalCount: 0 }));
      if (!d.TotalCount) break;
      await sleep(5000);
    }
  }
  const retry = async (what, fn) => {
    for (let i = 0; i < 36; i++) {
      try { await fn(); return log(`  已删 ${what}`); }
      catch (e) {
        if (/NotFound|NotExist/i.test(e.code)) return log(`  ${what} 早已不存在`);
        if (i === 35) throw e;
        await sleep(5000);
      }
    }
  };
  if (st.sgId) await retry(`安全组 ${st.sgId}`, () => tc('vpc', region, 'DeleteSecurityGroup', { SecurityGroupId: st.sgId }));
  if (st.keyId) await retry(`密钥 ${st.keyId}`, () => tc('cvm', region, 'DeleteKeyPairs', { KeyIds: [st.keyId] }));
  sshConfigSet(name, null);
  if (st.ip) forgetHost(st.ip);
  reminder('done', name);
  const hours = (Date.now() - Date.parse(st.createdAt)) / 3.6e6;
  fs.rmSync(stateDir(name), { recursive: true, force: true });
  console.log(JSON.stringify({ ok: true, name, deleted: [st.instanceId, st.sgId, st.keyId].filter(Boolean), hours: +hours.toFixed(2),
    estMachineCost: st.pricePerHour ? +(hours * st.pricePerHour).toFixed(2) : null }, null, 2));
}

// ---------- status / links ----------
async function status(only) {
  const names = fs.existsSync(STATE_ROOT) ? fs.readdirSync(STATE_ROOT).filter((n) => fs.existsSync(stateFile(n))) : [];
  const rows = [];
  for (const n of names.filter((n) => !only || n === only)) {
    const st = loadState(n);
    let state = '—';
    if (st.instanceId) {
      const d = await tc('cvm', st.region, 'DescribeInstances', { InstanceIds: [st.instanceId] }).catch((e) => ({ err: e.code }));
      state = d.err || d.InstanceSet?.[0]?.InstanceState || 'GONE';
    }
    const hours = (Date.now() - Date.parse(st.createdAt)) / 3.6e6;
    rows.push({ name: n, state, ip: st.ip, region: st.region, instanceId: st.instanceId, hours: +hours.toFixed(2),
      estMachineCost: st.pricePerHour ? +(hours * st.pricePerHour).toFixed(2) : null });
  }
  console.log(JSON.stringify(rows, null, 2));
}
function showLinks(name) {
  const st = loadState(name);
  if (!st?.creds || !st.ip) die(`${name} 没有可用配置`);
  console.log(JSON.stringify(writeLinks(st), null, 2));
}

// ---------- main ----------
const [cmd, name, ...rest] = process.argv.slice(2);
const opts = {};
for (let i = 0; i < rest.length; i++) {
  if (rest[i] === '--region') opts.region = rest[++i];
  else if (rest[i] === '--bw') opts.bw = rest[++i];
  else if (rest[i] === '--no-reminder') opts.noReminder = true;
}
const needName = () => { if (!name || !/^[a-z][a-z0-9-]{0,20}$/.test(name)) die('name 要求小写字母开头，字母数字和-，≤21 字符'); };
try {
  if (cmd === 'up') { needName(); await up(name, opts); }
  else if (cmd === 'down') { needName(); await down(name); }
  else if (cmd === 'status') await status(name);
  else if (cmd === 'links') { needName(); showLinks(name); }
  else die('用法：china-vless.mjs up|down|status|links <name> [--region ap-shanghai] [--bw 100] [--no-reminder]');
} catch (e) { die(e.message); }
