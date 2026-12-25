// /posts.json — KO 글 전체 색인(최신순). 아카이브의 글 찾기가 읽고, 기계 판독용으로도 쓴다.
// 2026-12 Daily Briefing 이 c: 'briefing' 으로 들어온다(m 은 빈 배열). 옛 항목의 필드는 그대로다.
// 한 줄 = { d: 발행일, c: 섹션, m: 시장, s: slug(주소 = /<c>/<s>/), t: 제목, a: 데이터 기준일 }
import { allEntries } from '../components/feedData';

export async function GET() {
  return new Response(JSON.stringify(await allEntries('ko')), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
