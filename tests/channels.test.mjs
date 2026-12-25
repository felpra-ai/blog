// 네 채널 잇기와 자료의 모양 — '이어서 보기', 최근 화 자료(channels.json)가 없을 때, 캐릭터 그림이 없는지, 축약판이 나가는 날에도 빌드가 되는지를 본다.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = 'https://www.youtube.com/@FELPRA2026/live', THREADS = 'https://www.threads.com/@felpra.ai', INSTA = 'https://www.instagram.com/felpra.ai/';
const hrefs = (s) => [...s.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

const DATA = 'src/data/briefing';
const read = (dir, f) => JSON.parse(fs.readFileSync(path.join(dir, DATA, f), 'utf8'));
// 축약판 — 글쓰기가 검증을 세 번 통과하지 못한 날 나가는 호. 새 가설과 분석 문단이 없어 발행기가 아래 칸을 비워 보낸다.
const compact = (b, issue) => ({
  ...b, issue, display_id: issue.slice(5).replace('-', ''), edition: 'compact', revision: 1, corrections: [], hyp: null, claims: [], results: [],
  paragraphs: b.paragraphs.filter((p) => p.section === 'lead'),
  view: { ...b.view, next: { ...b.view.next, question: null }, markets: { ...b.view.markets, rows: b.view.markets.rows.map((m) => ({ ...m, paragraphs: [] })) }, reports: b.view.reports.map((r) => ({ ...r, paragraph: null, title: { ko: 'Headline', en: 'Headline' } })) },
});

describe('축약판이 최신 호이고 최근 화 자료가 없을 때', () => {
  let dir;
  const html = (u) => fs.readFileSync(path.join(dir, 'dist', u, 'index.html'), 'utf8');
  const main = (u) => html(u).match(/<main>([\s\S]*?)<\/main>/)[1];
  const onward = (u) => main(u).match(/<section id="onward"[^>]*>[\s\S]*?<\/section>/)[0];
  const real = read(ROOT, 'index.json'), SHORT = '2099-01-01-AM', short = `briefing/${SHORT.toLowerCase()}`;
  const issues = [{ ...real.issues[0], issue: SHORT, display_id: '0101-AM', edition: 'compact' }, ...real.issues];
  const posts = issues.flatMap(({ issue }) => ['', '-en'].map((sfx) => `briefing/${issue.toLowerCase()}${sfx}`));

  before(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'felpra-channels-'));
    for (const ent of fs.readdirSync(ROOT)) {
      if (['node_modules', 'dist', '.astro', '.git', 'tests'].includes(ent)) continue;
      fs.cpSync(path.join(ROOT, ent), path.join(dir, ent), { recursive: true });
    }
    fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(dir, 'node_modules'));
    fs.rmSync(path.join(dir, DATA, 'channels.json'), { force: true });
    fs.writeFileSync(path.join(dir, DATA, `${SHORT.toLowerCase()}.json`), JSON.stringify(compact(read(ROOT, `${real.issues[0].issue.toLowerCase()}.json`), SHORT)));
    fs.writeFileSync(path.join(dir, DATA, 'index.json'), JSON.stringify({ ...real, issues }));
    for (const c of ['market', 'spotlight']) {                          // 보관 글은 몇 편만 남겨 빌드를 줄인다
      const d = path.join(dir, 'src/content', c), all = fs.readdirSync(d).filter((n) => n.endsWith('.md')).sort();
      all.slice(0, -6).forEach((n) => fs.rmSync(path.join(d, n)));
    }
    const r = spawnSync('npm', ['run', 'build'], { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 600_000 });
    if (r.status !== 0) throw new Error(`build failed (status ${r.status})\n${`${r.stdout ?? ''}${r.stderr ?? ''}`.slice(-4000)}`);
  });
  after(() => { if (dir) fs.rmSync(dir, { recursive: true, force: true }); });

  test('메인과 브리핑마다 방송, Threads, 인스타툰으로 이어진다', () => {
    for (const u of ['', 'en', ...posts]) assert.deepEqual(hrefs(onward(u)), [LIVE, THREADS, INSTA], u || '/');
    for (const u of posts) assert.ok(main(u).indexOf('id="onward"') < main(u).indexOf('id="limits"'), u);
  });
  test('최근 화 자료가 없으면 그 문장만 빠진다', () => {
    for (const u of ['', posts[0]]) assert.ok(onward(u).includes('인스타툰') && !onward(u).includes('최근 화'), u || '/');
  });
  test('축약판에는 비어 있는 질문과 가설 번호를 그리지 않는다', () => {
    for (const u of [short, `${short}-en`]) {
      const s = main(u);
      assert.ok(!s.includes('class="bf-carry"') && !/HYP-\d/.test(s.match(/<section id="ask-next"[\s\S]*?<\/section>/)[0]), u);
      assert.ok(s.includes('id="bfCopy"') && s.includes(u.endsWith('-en') ? 'Short edition' : '축약판입니다'), u);
      assert.doesNotMatch(s, /undefined|null|\[object/, u);
    }
    for (const u of posts.slice(2)) assert.ok(main(u).includes('class="bf-carry"'), u);
  });
  test('영문 화면의 이어서 보기에 한글이 없다', () => {
    for (const u of ['en', ...posts.filter((p) => p.endsWith('-en'))]) assert.doesNotMatch(onward(u), /[가-힣]/, u);
  });
  test('네 채널을 고르는 화면은 felpra.ai 에 있다', () => {
    assert.ok(hrefs(main('about')).includes('https://felpra.ai/start/') && hrefs(main('en/about')).includes('https://felpra.ai/start/?lang=en'));
    assert.ok(!fs.existsSync(path.join(dir, 'dist/start')) && !fs.existsSync(path.join(dir, 'dist/en/start')));
  });
  test('안내 화면이 읽는 자료에는 최신 호의 제목과 주소만 있다', () => {
    const got = JSON.parse(fs.readFileSync(path.join(dir, 'dist/latest.json'), 'utf8')), x = issues[0], at = `https://blog.felpra.ai/briefing/${x.issue.toLowerCase()}`;
    assert.deepEqual(got, { briefing: { no: x.display_id, title: x.title, url: { ko: `${at}/`, en: `${at}-en/` } }, toon: null });
  });
  test('브리핑 화면에는 그림이 없다', () => {                         // 리서치 자료라 캐릭터 그림을 싣지 않는다
    for (const u of ['', 'en', 'briefing', 'en/briefing', 'checks', 'en/checks', ...posts]) assert.doesNotMatch(main(u), /<img|<picture|background-image|\/images\/|\/avatars\//, u || '/');
  });
  test('발행 확인이 읽는 표시가 모두 있다', () => {
    for (const u of posts) {
      assert.match(main(u), /data-briefing="[^"]+"/, u);
      assert.match(main(u), /<span data-f="F\d{3}">[^<]*<\/span>/, u);
      const ids = new Set([...main(u).matchAll(/<(?:section|details) id="([\w-]+)"/g)].map((m) => m[1]));
      for (const id of ['results', 'changes', 'markets', 'macro', 'edge', 'next', 'schedule', 'ask-next', 'onward', 'limits', 'evidence']) assert.ok(ids.has(id), `${u} #${id}`);
    }
  });
});
