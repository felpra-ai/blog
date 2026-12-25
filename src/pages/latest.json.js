// /latest.json — 네 채널을 고르는 felpra.ai/start/ 가 읽는 최신 호와 최근 화. 이미 공개된 제목과 주소만 낸다.
import { hrefOf, index } from '../lib/briefing';
import { latestToon } from '../lib/channels';

const SITE = 'https://blog.felpra.ai';

export async function GET() {
  const b = index().issues[0], toon = latestToon('ko');
  const body = {
    briefing: b ? { no: b.display_id, title: b.title, url: { ko: SITE + hrefOf(b.issue, 'ko'), en: SITE + hrefOf(b.issue, 'en') } } : null,
    toon: toon ? { title: toon.title, url: toon.url } : null,
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
