// 보관 — 시장별 시황과 스포트라이트는 Daily Briefing 으로 바뀌며 새 글이 나오지 않는다. 주소는 그대로 둔다.
import type { Lang } from './briefing';

/** 옛 형식의 마지막 발행일. 전환하는 날 채운다(명세 Phase 5). 비어 있으면 실제 배포 빌드가 멈춘다. */
export const ENDED: string | null = '2026-12-25';
/** 매매일지를 내리고 보관 글에서 엔진 값을 뺀 판이 공개된 날. ENDED 와 함께 채운다. */
export const TIDIED: string | null = '2026-12-25';
export const ARCHIVED = ['market', 'spotlight'] as const;
export const isArchived = (col: string) => (ARCHIVED as readonly string[]).includes(col);

const day = (name: string, v: string | null): string => {
  if (!v && process.env.GITHUB_ACTIONS) throw new Error(`[archive] ${name} 이 비어 있다`);
  return v ?? '2026-MM-DD';
};
export const endedOn = () => day('ENDED', ENDED);
export const tidiedOn = () => day('TIDIED', TIDIED);

/** 보관 글 맨 위 안내 — [앞부분, 링크 글자, 뒷부분] */
export function notice(lang: Lang): [string, string, string] {
  return lang === 'en'
    ? [`This is an archived report. This format ended on ${endedOn()}. For current analysis, see the `, 'FELPRA Daily Briefing', '.']
    : [`이 글은 보관된 자료입니다. 이 형식의 발행은 ${endedOn()}에 끝났습니다. 최신 분석은 `, 'FELPRA Daily Briefing', '에서 볼 수 있습니다.'];
}
