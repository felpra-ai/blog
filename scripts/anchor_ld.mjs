// 빌드 직전: 원장 앵커 페이지의 Dataset JSON-LD 를 src/lib/anchorDataset.ts 로 보완하도록 연결한다 (2026-11-29).
//
// 맥미니 ledger_anchor_publisher 가 만드는 페이지는
//   <script type="application/ld+json" is:inline set:html={JSON.stringify(anchorLd)} />
// 를 낸다. 이 줄을 anchorDataset(anchorLd) 로 바꾸고 import 를 더한다. 이미 바뀐 파일은 건너뛴다(멱등).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/pages/anchors';
const RAW = 'set:html={JSON.stringify(anchorLd)}';
const WRAPPED = 'set:html={JSON.stringify(anchorDataset(anchorLd))}';
const IMPORT = "import { anchorDataset } from '../../lib/anchorDataset';";
const LAYOUT_IMPORT = /^import PostLayout from '\.\.\/\.\.\/layouts\/PostLayout\.astro';[ \t\r]*$/m; // \s 는 다음 빈 줄까지 먹는다

let changed = 0;
let missing = 0;
for (const n of readdirSync(DIR)) {
  if (!/^\d{4}-\d{2}-\d{2}(-en)?\.astro$/.test(n)) continue;
  const p = join(DIR, n);
  const s = readFileSync(p, 'utf8');
  if (!s.includes(RAW)) {
    if (!s.includes(WRAPPED)) { missing += 1; console.warn(`[anchor_ld] 예상한 JSON-LD 줄이 없다: ${p}`); }
    continue;
  }
  if (!LAYOUT_IMPORT.test(s)) { missing += 1; console.warn(`[anchor_ld] PostLayout import 줄이 없다: ${p}`); continue; }
  const t = s.replace(LAYOUT_IMPORT, (m) => `${m.trimEnd()}\n${IMPORT}`).replace(RAW, WRAPPED);
  writeFileSync(p, t);
  changed += 1;
}
console.log(`[anchor_ld] wired ${changed} anchor page(s)${missing ? ` · ${missing} 건너뜀(형식 다름)` : ''}`);
