// 글씨체 선언(src/styles/fonts.css)을 만든다. 빌드 때는 돌지 않고, 굵기나 글씨체를 바꿀 때만 손으로 돌린다: node scripts/fonts_css.mjs
//
// fonts.bunny.net 의 모음 CSS 에는 조각마다의 글자 범위(unicode-range)가 없어, 브라우저가 맞는 조각을 찾을 때까지 하나씩 받아 본다(브리핑 한 편에 3.7MB).
// 같은 파일을 그대로 쓰되 범위를 적어 주면 화면에 나온 글자가 든 조각만 받는다. 범위는 글씨체를 조각낸 fontsource 의 표에서 읽는다.
import fs from 'node:fs';

const FAMILIES = [
  { id: 'ibm-plex-sans-kr', name: 'IBM Plex Sans KR', weights: [400, 500, 600] },
  { id: 'noto-serif-kr', name: 'Noto Serif KR', weights: [600] },
];
const SKIP = new Set(['cyrillic', 'cyrillic-ext', 'vietnamese', 'greek', 'greek-ext']);

const out = ['/* 만든 파일 — 직접 고치지 않는다. scripts/fonts_css.mjs */'];
for (const f of FAMILIES) {
  const res = await fetch(`https://api.fontsource.org/v1/fonts/${f.id}`);
  if (!res.ok) throw new Error(`${f.id}: ${res.status}`);
  const { unicodeRange } = await res.json();
  if (Object.keys(unicodeRange).length < 50) throw new Error(`${f.id}: 글자 범위표가 비었다`);
  // 같은 조각의 굵기끼리 붙여 둔다. 긴 범위 글자가 바로 옆에서 되풀이돼야 압축이 잘 된다.
  for (const [key, range] of Object.entries(unicodeRange)) {
    const slice = key.replace(/[[\]]/g, '');
    if (SKIP.has(slice)) continue;
    const r = range.toUpperCase().replace(/\s+/g, '');
    for (const w of f.weights) out.push(`@font-face{font-family:'${f.name}';font-weight:${w};font-display:swap;src:url(https://fonts.bunny.net/${f.id}/files/${f.id}-${slice}-${w}-normal.woff2) format('woff2');unicode-range:${r}}`);
  }
}
fs.writeFileSync(new URL('../src/styles/fonts.css', import.meta.url), out.join('\n') + '\n');
console.log(`${out.length - 1}개`);
