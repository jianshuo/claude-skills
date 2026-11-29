#!/usr/bin/env node
// 列出全部已有套件，给「直接挑一个套件」用（见 references/选画风.md 第 3 节）：
//   每个套件一行：名字、已用几本（kits/USAGE.tsv）、label、fits（适合）、avoid（别用）。
// 用法：node list_kits.mjs        按用量从少到多排，题材同样贴合时优先挑用得少的
import fs from 'node:fs';
import path from 'node:path';

const KITS = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'kits');
const usage = {};
try { for (const l of fs.readFileSync(path.join(KITS, 'USAGE.tsv'), 'utf8').split('\n')) { const k = l.split('\t')[2]; if (k) usage[k] = (usage[k] || 0) + 1; } } catch {}
const kits = fs.readdirSync(KITS).filter(d => fs.existsSync(path.join(KITS, d, 'kit.json')))
  .map(d => ({ name: d, n: usage[d] || 0, ...JSON.parse(fs.readFileSync(path.join(KITS, d, 'kit.json'), 'utf8')) }))
  .sort((a, b) => a.n - b.n || a.name.localeCompare(b.name));

console.log(`共 ${kits.length} 个套件（按已用本数从少到多）`);
for (const k of kits) console.log(`\n■ ${k.name}（已用 ${k.n} 本）${k.label || ''}\n  适合：${k.fits || '—'}\n  别用：${k.avoid || '—'}`);
