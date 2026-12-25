// RSS (KO) — 내용은 src/lib/rss.js. 네이버 서치어드바이저에 제출한 주소라 바꾸지 않는다.
import { feed } from '../lib/rss.js';

export const GET = () => feed('ko');
