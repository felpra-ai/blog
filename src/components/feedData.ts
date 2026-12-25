// 빌드 타임 글 데이터 — 목록 페이지·홈 '오늘' 카드·/posts.json·/llms.txt 가 함께 쓴다.
import { getCollection } from 'astro:content';
import type { Col, Entry, Lang } from './feedCore';
import { publicCols } from '../lib/publicScope.mjs';
import { ARCHIVED } from '../lib/archive';
import { index, slugOf } from '../lib/briefing';

export const ALL_COLS: Col[] = publicCols(['market', 'spotlight']);
const day = (d?: Date) => (d ? new Date(d).toISOString().slice(0, 10) : undefined);

/** lang 글만, 최신순. */
export async function entries(lang: Lang, cols: Col[] = ALL_COLS): Promise<Entry[]> {
  const rows: [number, Entry][] = [];
  for (const c of publicCols(cols) as Col[]) {
    const xs = await getCollection(c, ({ data }: any) => !data.draft && (lang === 'en' ? data.lang === 'en' : data.lang !== 'en'));
    for (const x of xs as any[]) {
      const e: Entry = { d: day(x.data.date)!, c, m: x.data.markets ?? [], s: x.slug, t: x.data.title };
      const a = day(x.data.data_as_of);
      if (a) e.a = a;
      rows.push([x.data.date.valueOf(), e]);
    }
  }
  return rows.sort((p, q) => q[0] - p[0]).map(([, e]) => e);
}

/** 보관 글을 데이터 기준일의 달로 묶는다. 최신 달이 앞. */
export async function archiveMonths(lang: Lang): Promise<{ month: string; posts: Entry[]; n: Record<string, number> }[]> {
  const out = new Map<string, Entry[]>();
  for (const e of await entries(lang, [...ARCHIVED])) {
    const k = (e.a ?? e.d).slice(0, 7);
    out.set(k, [...(out.get(k) ?? []), e]);
  }
  return [...out].sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([month, posts]) => ({
    month, posts, n: posts.reduce((n, e) => ({ ...n, [e.c]: (n[e.c] ?? 0) + 1 }), {} as Record<string, number>),
  }));
}

/** /posts.json 용 — 브리핑(c: 'briefing', d=한국 날짜)과 옛 글을 최신순으로. 옛 항목의 필드와 값은 그대로다. */
export async function allEntries(lang: Lang): Promise<Entry[]> {
  const news = index().issues.map((x): Entry => ({ d: x.issue.slice(0, 10), c: 'briefing', m: [], s: slugOf(x.issue, lang), t: `${x.display_id} ${x.title[lang]}`, a: x.issue.slice(0, 10) }));
  const old = await entries(lang);
  const out: Entry[] = [];
  for (const e of old) {                                    // 같은 날이면 브리핑이 앞
    while (news.length && news[0].d >= e.d) out.push(news.shift()!);
    out.push(e);
  }
  return [...out, ...news];
}

/** 최신 원장 앵커 날짜 (src/pages/anchors/<날짜>.astro 기준). */
export function latestAnchor(): string | null {
  const files = Object.keys(import.meta.glob('../pages/anchors/20*-en.astro'));
  const days = files.map((f) => f.match(/(20\d{2}-\d{2}-\d{2})-en\.astro$/)?.[1]).filter(Boolean).sort() as string[];
  return days.length ? days[days.length - 1] : null;
}

export const anchorHref = (d: string, lang: Lang) => `/anchors/${d}${lang === 'en' ? '-en' : ''}/`;
