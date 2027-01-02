// Daily Briefing 자료 — 발행기가 쓴 src/data/briefing/*.json 을 빌드 때 읽는다.
//
// 한 호 = 파일 하나. 국문·영문 글, 메인, 목록, 점검 기록, RSS, posts.json, llms.txt 가 모두 여기서 나오므로 두 언어의 값이 갈라질 수 없다.
// 등급, 정산 문구, 막대 길이는 발행기가 이미 정해 둔 글자와 값이다. 여기와 화면 부품은 계산하지 않고 HTML 에 옮기기만 한다.
// 이 폴더는 빌드 재료다. 사이트에서 따로 내려받게 하지 않는다.
import fs from 'node:fs';
import path from 'node:path';

export type Lang = 'ko' | 'en';
export interface Text { ko: string; en: string }
export interface Paragraph extends Text { id: string; section: string; kind: string; notes: Text[] }
export interface Words { due: Text; baseline: Text; upheld: Text; refuted: Text; undetermined: Text }
export type Status = 'pending' | 'upheld' | 'partial' | 'refuted' | 'undetermined' | 'withdrawn';
export interface Claim { id: string; hyp: string; type: 'judgment' | 'hypothesis'; issue: string; statement: Text; words: Words; status: Status; threads_url: string | null }
export interface ResultRow { label: Text; before: Text | null; before_at: Text | null; after: Text | null; after_at: Text | null }
export interface Result { id: string; claim_id: string; hyp: string; origin: 'briefing' | 'threads'; origin_issue: string | null; origin_at: Text; threads_url: string | null; type: 'judgment' | 'hypothesis'; statement: Text; outcome: Status; recap: Text; note: Text | null; rows: ResultRow[]; supersedes: string | null }
export type IndexResult = Result & { issue: string; superseded: boolean };
export type IndexClaim = Claim & { results: IndexResult[]; withdrawn: Text | null };
export interface Correction { revision: number; kind: 'error' | 'typo'; at: string; at_text: Text; summary: Text; reason: Text; changes: { label: Text; before: Text; after: Text }[] }
export interface When { date: Text; collected: Text; published: Text }
export interface IndexIssue { issue: string; display_id: string; revision: number; edition: 'full' | 'compact'; sample: boolean; title: Text; summary: Text; when: When; published_at: string; modified_at: string; late?: Text | null }      // late = 예정 시각에 내지 못하고 늦게 낸 호의 안내
export interface Skipped { issue: string; display_id: string; code: string; reason: Text; date: Text; at: string }
export interface Index { updated_at: string; issues: IndexIssue[]; skipped: Skipped[]; claims: IndexClaim[]; threads: IndexResult[] }
export interface Bar { fact: string; label: Text; way: 'up' | 'down'; width: number }
/** 읽을 때 살필 점 — 2026-12-27 오전 호부터. 그 앞의 호에는 대신 신뢰도 등급(Trust)이 있다. */
export interface Care { head: Text; text: Text; rows: { market: string; label: Text; text: Text }[] }
export interface Trust { market: string; label: Text; level: 'high' | 'normal' | 'caution' | 'none'; grade: Text; why: Text }
export interface Brief extends IndexIssue { digest: string; hyp: string | null; headline: Text; paragraphs: Paragraph[]; slots: Record<string, Text>; results: Result[]; claims: Claim[]; waiting: Claim[]; view: any; corrections: Correction[]; disclaimer: Text }

const DIR = path.join(process.cwd(), 'src', 'data', 'briefing');
const EMPTY: Index = { updated_at: '', issues: [], skipped: [], claims: [], threads: [] };
const memo = new Map<string, any>();

export function read(name: string): any {
  if (import.meta.env.PROD && memo.has(name)) return memo.get(name);
  const file = path.join(DIR, name);
  const obj = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  memo.set(name, obj);
  return obj;
}

/** 목록. 최신 호가 앞이다. 아직 한 호도 없으면 빈 목록. */
export function index(): Index {
  const idx: Index = read('index.json') ?? EMPTY;
  // 견본(화면을 보려고 만든 자료)은 실제 배포에 나가지 못한다.
  if (process.env.GITHUB_ACTIONS && idx.issues.some((x) => x.sample)) throw new Error('[briefing] 견본 호가 배포 빌드에 들어 있다');
  return idx;
}

export function brief(issue: string): Brief {
  const b = read(`${issue.toLowerCase()}.json`);
  if (!b) throw new Error(`[briefing] 목록에 있는 호의 자료가 없다: ${issue}`);
  return b;
}

export const briefs = (): Brief[] => index().issues.map((x) => brief(x.issue));
/** 정산 전부 — 브리핑의 판단과 Threads 에 먼저 올린 가설. 최근에 실린 것이 앞이다. */
export const allResults = (): IndexResult[] => { const x = index(); return [...x.threads, ...x.claims.flatMap((c) => c.results)].sort((a, b) => (a.issue < b.issue ? 1 : a.issue > b.issue ? -1 : a.id < b.id ? -1 : 1)); };
export const slugOf = (issue: string, lang: Lang) => issue.toLowerCase() + (lang === 'en' ? '-en' : '');
export const hrefOf = (issue: string, lang: Lang) => `/briefing/${slugOf(issue, lang)}/`;
export const displayId = (issue: string) => issue.slice(5).replace('-', '');            // 2026-12-23-AM → 1223-AM
/** 목록의 날짜와 달 — 호 이름(2026-12-23-AM)에서 만든다. 해는 달 제목에만 적는다. */
const dayText = (issue: string, lang: Lang, o: Intl.DateTimeFormatOptions) => new Date(`${issue.slice(0, 10)}T00:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR', { ...o, timeZone: 'UTC' });
export const dayOf = (issue: string, lang: Lang) => dayText(issue, lang, { month: lang === 'en' ? 'short' : 'long', day: 'numeric', weekday: 'short' });
export const monthOf = (issue: string, lang: Lang) => dayText(issue, lang, { year: 'numeric', month: 'long' });
/** 문단의 첫 문장. 자리표시 안에는 마침표+공백이 없으므로 원문에서 자른다. */
export const firstOf = (t: Text): Text => { const cut = (s: string) => s.split(/(?<=[.!?])\s/, 1)[0]; return { ko: cut(t.ko), en: cut(t.en) }; };
export const anchorOf = (hyp: string) => hyp.toLowerCase();                              // HYP-20261224-KR-FLOW → 원래 호 안의 자리
export const pageTitle = (b: IndexIssue, lang: Lang) => `FELPRA Daily Briefing ${b.display_id} | ${b.title[lang]}`;
/** 발행 뒤 확인이 '이 페이지가 어느 자료로 만들어졌는지' 를 읽는 표시. */
export const stampOf = (b: Brief) => `${b.issue}:${b.revision}:${b.digest}`;
/** 한국 시각 ISO (+09:00). */
export const kst = (iso: string) => new Date(Date.parse(iso) + 9 * 3600e3).toISOString().slice(0, 19) + '+09:00';

function slot(b: Brief, key: string): Text {
  const t = b.slots[key];
  if (!t) throw new Error(`[briefing] ${b.issue}: 자료에 없는 글자 ${key}`);
  return t;
}
export const val = (b: Brief, id: string, lang: Lang) => slot(b, id)[lang];

export interface Piece { s: string; f?: string }
/** 문구를 조각으로 — 자리표시는 slots 의 글자와 그 번호로 바꾼다. */
export function pieces(b: Brief, text: string, lang: Lang): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(/\{\{([^}|]+)(\|[a-z]+)?\}\}/g)) {
    if (m.index! > at) out.push({ s: text.slice(at, m.index) });
    out.push({ s: slot(b, m[1] + (m[2] ?? ''))[lang], f: m[1] });
    at = m.index! + m[0].length;
  }
  if (at < text.length) out.push({ s: text.slice(at) });
  return out;
}

/** 이 판단의 지금 상태와 결과 — 목록 파일이 정본이다(원래 호의 파일은 발행 때 그대로라 결과를 모른다). */
export const claimNow = (id: string): IndexClaim | undefined => index().claims.find((c) => c.id === id);

/** 화면이 마지막으로 달라진 시각 — 정정본이 나왔거나, 이 호의 판단에 결과가 붙었을 때. */
export function modifiedAt(b: IndexIssue): string {
  const idx = index();
  const at = new Map(idx.issues.map((x) => [x.issue, x.published_at]));
  const later = idx.claims.filter((c) => c.issue === b.issue).flatMap((c) => c.results.map((r) => at.get(r.issue)!)).filter(Boolean);
  return [b.modified_at, ...later].sort().at(-1)!;
}

export const STATUS: Record<Status, Text> = {
  pending: { ko: '대기', en: 'Pending' },
  upheld: { ko: '지지', en: 'Supported' },
  partial: { ko: '부분 지지', en: 'Partly supported' },
  refuted: { ko: '반증', en: 'Refuted' },
  undetermined: { ko: '미확인', en: 'Unconfirmed' },
  withdrawn: { ko: '철회', en: 'Withdrawn' },
};
export const KIND: Record<string, Text> = {
  observation: { ko: '관측', en: 'Observation' },
  hypothesis: { ko: '가설', en: 'Hypothesis' },
  interpretation: { ko: '해석', en: 'Interpretation' },
  official: { ko: '공식 일정', en: 'Official schedule' },
  news: { ko: '뉴스 보도', en: 'News report' },
  rule: { ko: '정산', en: 'Settlement' },
};
/** 구분 표시의 뜻 — 글의 검증 영역과 방법론이 함께 쓴다. */
export const KIND_NOTE: Record<string, Text> = {
  observation: { ko: 'FELPRA MCP에서 받은 값입니다. 데이터 시각을 함께 적습니다.', en: 'A value received from FELPRA MCP, with its data time.' },
  hypothesis: { ko: '아직 확인하지 않은 예상입니다. 관측된 사실도, 인과관계의 근거도 아닙니다.', en: 'An expectation that has not been checked yet. It is not an observed fact and not evidence of cause.' },
  interpretation: { ko: '관측한 값에 붙인 우리의 읽기입니다. 제목과 머리 문단이 여기에 속합니다.', en: 'Our reading of the observed values. The headline and lead paragraphs belong here.' },
  official: { ko: '발표 기관의 일정 원문에서 확인한 발표입니다. MCP 데이터가 아닙니다.', en: 'A release confirmed in the issuing agency’s own schedule. Not MCP data.' },
  news: { ko: '언론사 보도를 짧게 옮긴 것으로 매체와 게재 시각을 적습니다. FELPRA가 관측한 값이 아닙니다.', en: 'A short summary of a press report, with the outlet and publication time. Not something FELPRA observed.' },
};
/** 기사 제목만 실은 호의 뉴스 설명. */
export const HEADLINE_NOTE: Text = {
  ko: '언론사가 낸 기사의 제목으로 매체와 게재 시각을 적습니다. FELPRA가 관측한 값이 아닙니다.', en: 'A headline as published by the outlet, with the outlet and publication time. Not something FELPRA observed.',
};
export const RULE_NOTE: Text = {
  ko: '브리핑의 점검 규칙에 따른 결과이며 예측 원장의 판정과 다를 수 있습니다.',
  en: 'Results follow the briefing’s own checking rules and may differ from the grading in the prediction ledger.',
};
export const ONE_CASE: Text = {
  ko: '한 번의 결과는 사례 하나이며 가설을 증명하거나 폐기하지 않습니다.',
  en: 'One result is a single case. It does not prove or discard the hypothesis.',
};
/** Threads 와 브리핑이 어떻게 다른지 한 줄. 신뢰도 등급을 싣던 호에는 그때의 문장을 그대로 둔다. */
export const pairNote = (b: Brief): Text => b.view.trust ? {
  ko: 'Threads는 지금 움직이는 것을 짧게 전하고, 이 브리핑은 신호를 얼마나 믿을지와 가설이 맞았는지까지 다룹니다.',
  en: 'Our Threads posts cover what is moving now. This briefing adds how far to trust the signals and whether earlier hypotheses held up.',
} : {
  ko: 'Threads는 지금 움직이는 것을 짧게 전하고, 이 브리핑은 그 근거와 가설이 맞았는지까지 다룹니다.',
  en: 'Our Threads posts cover what is moving now. This briefing adds the evidence behind it and whether earlier hypotheses held up.',
};
export const THREADS_HOME = 'https://www.threads.com/@felpra.ai';
