// 숏 장부(합성) 별도 섹션 — 누적 트랙레코드 (12-08 CEO 승인 「매매일지 롱·숏 탭과 공개 집계 준비 화면」).
// 데이터: alltime.json `short` = 맥미니 exposure/blog/short_book 표시 계약(short-display-v1).
// - 공개 집계(status ok)가 아니면 안내 문구만 — 수치 · 개별 거래 없음. `short` 키가 없어도(옛 파일) 준비 중.
// - 롱 수치(시장별 거래 통계 · 곡선)와 더하지 않는다.
export type Lang = 'ko' | 'en';
const PENDING = ['not_connected', 'sealed'];
export const SHORT_KEYS = ['coin', 'kr', 'us'] as const;

export function shortMarkets(s: any): Record<string, any> {
  return s?.markets ?? {};
}
export function isPublic(m: any): boolean {
  return !!m && m.status === 'ok' && !!m.closed;
}
export function anyPublic(s: any): boolean {
  const ms = shortMarkets(s);
  return SHORT_KEYS.some((k) => isPublic(ms[k]));
}
/** 공개 집계가 아닌 시장의 칸 문구 — 숫자 대신. */
export function statusCell(m: any, lang: Lang): string {
  const st = m?.status ?? 'not_connected';
  if (PENDING.includes(st)) return lang === 'en' ? 'Coming soon' : '준비 중';
  if (st === 'delayed') return lang === 'en' ? 'Delayed' : '집계 지연';
  return lang === 'en' ? 'Not available' : '집계 없음';
}
/** 한 시장의 표 칸 [마감, 승률, 손익비, PF]. 계약 값 그대로 — 계산하지 않는다. */
export function shortRow(m: any, lang: Lang): string[] {
  if (!isPublic(m)) {
    const c = statusCell(m, lang);
    return [c, c, c, c];
  }
  const c = m.closed;
  if (c.n === 0) return [lang === 'en' ? '0 (normal)' : '0건 (정상)', '—', '—', '—'];
  const f2 = (v: any) => (typeof v === 'number' ? v.toFixed(2) : '—');
  return [c.n.toLocaleString(), typeof c.win_rate === 'number' ? `${c.win_rate}%` : '—', f2(c.payoff_ratio), f2(c.profit_factor)];
}
