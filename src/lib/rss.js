// RSS 2.0 — /rss.xml(KO) · /en/rss.xml(EN) 이 함께 쓴다. 의존성 없이 직접 만든다.
// 새 항목은 브리핑만 나온다. 옛 글은 주소와 guid 를 그대로 두고 밀려날 때까지 남긴다 — 구독자에게 새 글로 다시 가지 않게.
import { getCollection } from 'astro:content';
import { publicCols } from './publicScope.mjs';
import { hrefOf, index } from './briefing';

const SITE = 'https://blog.felpra.ai';
const MAX = 40;
const OLD = 20;                                            // 매매일지가 빠진 자리에 더 오래된 글이 새 항목처럼 올라오지 않게 옛 글 수를 묶는다
const COLS = publicCols(['market', 'spotlight']);
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function feed(lang) {
  const en = lang === 'en';
  const home = en ? '/en/' : '/';
  const items = index().issues.map((x) => ({
    title: `FELPRA Daily Briefing ${x.display_id} | ${x.title[lang]}`, url: SITE + hrefOf(x.issue, lang), cat: 'briefing', date: new Date(x.published_at), desc: x.summary[lang],
  }));
  const old = [];
  for (const c of COLS) {
    for (const p of await getCollection(c, ({ data }) => !data.draft && (data.lang === 'en') === en)) {
      old.push({ title: p.data.title, url: `${SITE}/${c}/${p.slug}/`, cat: c, date: p.data.date, desc: p.data.description });
    }
  }
  const newest = (a, b) => b.date.valueOf() - a.date.valueOf();
  items.push(...old.sort(newest).slice(0, OLD));
  items.sort(newest);
  const body = items.slice(0, MAX).map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${p.url}</link>
      <guid isPermaLink="true">${p.url}</guid>
      <category>${esc(p.cat)}</category>
      <pubDate>${p.date.toUTCString()}</pubDate>
      <description>${esc(p.desc)}</description>
    </item>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${en ? 'FELPRA Daily Briefing' : 'FELPRA 데일리 브리핑'}</title>
    <link>${SITE}${home}</link>
    <atom:link href="${SITE}${home}rss.xml" rel="self" type="application/rss+xml" />
    <description>${en ? 'A twice-daily market briefing covering US, Asian and crypto markets, with hypotheses checked in public.' : '미국·아시아·코인 시장을 하루 두 번 읽는 브리핑. 가설은 조건을 미리 정해 두고 공개적으로 점검합니다.'}</description>
    <language>${lang}</language>
${body}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
