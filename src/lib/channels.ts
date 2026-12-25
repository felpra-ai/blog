// 이어서 볼 다른 채널 — 방송, Threads, 인스타툰. 브리핑 아래와 메인의 '이어서 보기' 가 함께 쓴다.
// 네 채널을 한눈에 고르는 안내 화면은 felpra.ai/start/ 에 있다. 블로그는 리서치 자료라 캐릭터 그림을 싣지 않는다.
// 최근 화 제목만 발행기가 브리핑을 올릴 때 channels.json 으로 적어 준다. 파일이 없으면 그 문장만 빠진다.
import { read, THREADS_HOME, type Lang, type Text } from './briefing';

export interface Toon { label: string; title: string; at: string; url: string }
export interface Channel { id: 'live' | 'threads' | 'toon'; name: Text; href: string; what: Text; go: Text }

export const ONWARD: Channel[] = [
  {
    id: 'live', name: { ko: '라이브 방송', en: 'Live stream' }, href: 'https://www.youtube.com/@FELPRA2026/live',
    what: { ko: '브리핑은 발행한 시각에 멈춰 있습니다. 그 뒤의 시장 분위기는 24시간 방송에서 이어집니다.', en: 'A briefing stops at the time it was published. The stream follows the mood of the market from there, around the clock. In Korean.' },
    go: { ko: '방송 보기', en: 'Watch the stream' },
  },
  {
    id: 'threads', name: { ko: 'Threads', en: 'Threads' }, href: THREADS_HOME,
    what: { ko: '다음 호가 나오기 전에 크게 움직인 일은 Threads에 짧게 올립니다.', en: 'Larger moves between issues are posted on Threads in brief. In Korean.' },
    go: { ko: 'Threads 보기', en: 'Open Threads' },
  },
  {
    id: 'toon', name: { ko: '인스타툰', en: 'Comics on Instagram' }, href: 'https://www.instagram.com/felpra.ai/',
    what: { ko: '시장과 돈 이야기를 만화로 풀어 연재합니다.', en: 'Money and markets, told as a comic series. In Korean.' },
    go: { ko: '인스타툰 보기', en: 'Open Instagram' },
  },
];

/** 인스타그램에 마지막으로 올린 만화. 제목이 한국어라 영문 화면에는 싣지 않는다. */
export const latestToon = (lang: Lang): Toon | null => (lang === 'ko' ? (read('channels.json')?.toons?.[0] ?? null) : null);
