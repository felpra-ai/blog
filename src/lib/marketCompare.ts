// 세 시장 비교 (/market/compare/ · /en/market/compare/) — 2026-12-09.
// 새로 계산하지 않는다: 시장별 최신 시황 글·매매일지에 이미 실린 값을 빌드 때 그대로 옮긴다.
// 원천 = 생성기(mac_admin exposure/blog) 가 쓰는 글 형식 — 숏폼 파서(exposure/shorts/blogsrc.py)와 같은 표·줄을 읽는다.
// 못 읽은 칸은 null → 화면이 '값 없음'으로 적는다(지어내지 않는다).
import { getCollection } from 'astro:content';

export type Lang = 'ko' | 'en';
export const COMPARE_MARKETS = ['crypto', 'kr', 'us'] as const;
export type Mkt = (typeof COMPARE_MARKETS)[number];

/** '레짐 한눈에' 표에서 시장 행 이름 — 생성기 표기 그대로. */
const ROW_LABEL: Record<Lang, Record<Mkt, string>> = {
  ko: { crypto: '코인', kr: '국장', us: '미장' },
  en: { crypto: 'Crypto', kr: 'Korea', us: 'US' },
};
const GLANCE_H = /^###\s+(레짐 한눈에|Regime at a glance)\s*$/;
const SECTOR_RE = /^\*\*(섹터·바스켓|Sectors\/baskets)\*\*\s+—\s+(.+)$/;

export interface GlanceRow { label: string; regime: string; bull: string; bear: string; trend: string }
export interface Sectors { strong: string[]; weak: string[]; dominance: string | null }
export interface MarketCol {
  m: Mkt;
  post: { href: string; asOf: string; published: string } | null;
  glance: GlanceRow | null;
  /** 오늘의 판단 대상 — 시장 구조 상태 코드(frontmatter claim_value). 판단이 없는 회차면 null. */
  structure: string | null;
  claimId: string | null;
  /** 전일 판단 채점 — hit · invalidated · undecidable (+ 사유). 채점할 것이 없으면 null. */
  prev: { verdict: string; reason: string | null } | null;
  sectors: Sectors | null;
  journal: { href: string; asOf: string; n: number | null; winRate: number | null; pf: number | null; payoff: number | null } | null;
  /** 거래대금 흐름(12-10 발행분부터) — frontmatter turnover_*. 키가 없는 글(그 전 글)이면 null. */
  turnover: { status: string; date: string | null; ratio: number | null; up: string | null; down: string | null } | null;
}
export interface CompareData { cols: MarketCol[]; macro: { rows: GlanceRow[]; from: Mkt; asOf: string; href: string } | null }

const day = (d?: Date) => (d ? new Date(d).toISOString().slice(0, 10) : '');
/** 발행 시각 KST 'MM-DD HH:mm'. */
const kst = (d: Date) => {
  const t = new Date(new Date(d).getTime() + 9 * 3600_000).toISOString();
  return `${t.slice(5, 10)} ${t.slice(11, 16)}`;
};
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);

/** 표 한 줄 '| a | b | … |' → 칸 배열. 구분선(|---|)·표 아닌 줄은 null. */
function cells(line: string): string[] | null {
  const s = line.trim();
  if (!s.startsWith('|') || /^\|[\s|:-]+\|$/.test(s)) return null;
  return s.slice(1, s.endsWith('|') ? -1 : undefined).split('|').map((x) => x.trim());
}

/** 본문 '레짐 한눈에' 표 → 행 목록(머리 행 제외). 표가 없으면 []. */
export function parseGlance(body: string): GlanceRow[] {
  const lines = body.split('\n');
  const i = lines.findIndex((l) => GLANCE_H.test(l.trim()));
  if (i < 0) return [];
  const rows: GlanceRow[] = [];
  let seenHeader = false;
  for (const l of lines.slice(i + 1)) {
    const s = l.trim();
    if (s.startsWith('#')) break;
    const c = cells(s);
    if (!c) { if (rows.length && s && !s.startsWith('|')) break; continue; }
    if (!seenHeader) { seenHeader = true; continue; }
    if (c.length >= 5) rows.push({ label: c[0], regime: c[1], bull: c[2], bear: c[3], trend: c[4] });
  }
  return rows;
}

/** '**섹터·바스켓** — 강세: A, B · 약세: C · 도미넌스: x' → Sectors. 줄이 없으면 null. */
export function parseSectors(body: string): Sectors | null {
  for (const l of body.split('\n')) {
    const m = l.trim().match(SECTOR_RE);
    if (!m) continue;
    const out: Sectors = { strong: [], weak: [], dominance: null };
    for (const chunk of m[2].split(' · ')) {
      const k = chunk.slice(0, chunk.indexOf(':')).trim().toLowerCase();
      const v = chunk.slice(chunk.indexOf(':') + 1).trim();
      const names = v.split(',').map((x) => x.trim()).filter(Boolean);
      if (k === '강세' || k === 'strong') out.strong = names;
      else if (k === '약세' || k === 'weak') out.weak = names;
      else if (k === '도미넌스' || k === 'dominance') out.dominance = v || null;
    }
    return out;
  }
  return null;
}

async function latest(col: 'market' | 'journal', lang: Lang) {
  const xs = (await getCollection(col, ({ data }: any) =>
    !data.draft && (lang === 'en' ? data.lang === 'en' : data.lang !== 'en'))) as any[];
  const out: Partial<Record<Mkt, any>> = {};
  for (const x of xs.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())) {
    const m = x.data.markets?.[0] as Mkt | undefined;
    if (m && (COMPARE_MARKETS as readonly string[]).includes(m) && !out[m]) out[m] = x;
  }
  return out;
}

export async function compareData(lang: Lang): Promise<CompareData> {
  const [mk, jn] = await Promise.all([latest('market', lang), latest('journal', lang)]);
  const cols: MarketCol[] = COMPARE_MARKETS.map((m) => {
    const p = mk[m];
    const j = jn[m];
    const fm = (p?.data.metrics ?? {}) as Record<string, unknown>;
    const jm = (j?.data.metrics ?? {}) as Record<string, unknown>;
    const rows = p ? parseGlance(p.body) : [];
    const verdict = str(fm.prev_claim_verdict);
    return {
      m,
      post: p ? { href: `/market/${p.slug}/`, asOf: day(p.data.data_as_of ?? p.data.date), published: kst(p.data.date) } : null,
      glance: rows.find((r) => r.label === ROW_LABEL[lang][m]) ?? null,
      structure: str(fm.claim_value),
      claimId: str(fm.claim_id),
      prev: verdict ? { verdict, reason: str(fm.prev_claim_reason) } : null,
      sectors: p ? parseSectors(p.body) : null,
      turnover: str(fm.turnover_status) ? {
        status: str(fm.turnover_status)!, date: str(fm.turnover_date), ratio: num(fm.turnover_ratio_20d),
        up: str(fm.turnover_up), down: str(fm.turnover_down),
      } : null,
      journal: j ? {
        href: `/journal/${j.slug}/`, asOf: day(j.data.data_as_of ?? j.data.date),
        n: num(jm.closed_trades), winRate: num(jm.win_rate_pct), pf: num(jm.profit_factor), payoff: num(jm.payoff_ratio),
      } : null,
    };
  });
  // 매크로(변동성·채권 …)는 시장마다 같은 원천 — 가장 늦게 발행된 시황 글의 표에서 시장 행을 뺀 나머지.
  const newest = COMPARE_MARKETS.map((m) => mk[m]).filter(Boolean)
    .sort((a: any, b: any) => b.data.date.valueOf() - a.data.date.valueOf())[0];
  let macro: CompareData['macro'] = null;
  if (newest) {
    const own = new Set(Object.values(ROW_LABEL[lang]));
    const rows = parseGlance(newest.body).filter((r) => !own.has(r.label));
    if (rows.length) macro = { rows, from: newest.data.markets[0], asOf: day(newest.data.data_as_of ?? newest.data.date), href: `/market/${newest.slug}/` };
  }
  return { cols, macro };
}

// 레짐·추세 코드 → 사람 말 — 생성기 prompts.regime_words / trend_words 와 같은 표. 모르는 코드는 원문 그대로.
const SIDE: Record<string, [string, string]> = { bullish: ['강세', 'bullish'], bearish: ['약세', 'bearish'], neutral: ['중립', 'neutral'] };
const MOD: Record<string, [string, string]> = { extreme: ['극단적', 'extreme'], sideways: ['횡보 속', 'sideways, leaning'], strong: ['뚜렷한', 'strong'], weak: ['약한', 'weak'] };
const TREND: Record<string, [string, string]> = {
  improving: ['개선 중', 'improving'], stable: ['변화 없음', 'unchanged'], deteriorating: ['악화 중', 'deteriorating'],
  weakening: ['약화 중', 'weakening'], worsening: ['악화 중', 'worsening'], strengthening: ['강화 중', 'strengthening'],
};
export function regimeWords(code: string | null | undefined, lang: Lang): string {
  const i = lang === 'en' ? 1 : 0;
  const c = (code ?? '').toLowerCase().trim();
  if (SIDE[c]) return SIDE[c][i];
  const [mod, ...rest] = c.split('_');
  const side = rest.join('_');
  if (MOD[mod] && SIDE[side]) return `${MOD[mod][i]} ${SIDE[side][i]}`;
  return code ?? '';
}
export function trendWords(code: string | null | undefined, lang: Lang): string {
  const c = (code ?? '').toLowerCase().trim();
  return TREND[c]?.[lang === 'en' ? 1 : 0] ?? code ?? '';
}
