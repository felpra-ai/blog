// 네 채널 잇기와 자료의 모양 — '이어서 보기', 최근 화 자료(channels.json)가 없을 때, 캐릭터 그림이 없는지, 축약판이 나가는 날에도 빌드가 되는지를 본다.
// 첫 화면과 목록(최신 호 → 날짜별 한 줄), 유지 일수·선행 연결·질문의 근거처럼 있는 호에만 그리는 칸도 여기서 본다.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = (u) => `https://felpra.ai/live/?lang=${/^en(\/|$)|-en$/.test(u) ? 'en' : 'ko'}`, THREADS = 'https://www.threads.com/@felpra.ai', INSTA = 'https://www.instagram.com/felpra.ai/';
const hrefs = (s) => [...s.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

const DATA = 'src/data/briefing';
const read = (dir, f) => JSON.parse(fs.readFileSync(path.join(dir, DATA, f), 'utf8'));
// 축약판 — 글쓰기가 검증을 세 번 통과하지 못한 날 나가는 호. 새 가설과 분석 문단이 없어 발행기가 아래 칸을 비워 보낸다.
const compact = (b, issue) => ({
  ...b, issue, display_id: issue.slice(5).replace('-', ''), edition: 'compact', revision: 1, corrections: [], hyp: null, claims: [], results: [],
  paragraphs: b.paragraphs.filter((p) => p.section === 'lead'),
  view: { ...b.view, next: { ...b.view.next, question: null }, markets: { ...b.view.markets, rows: b.view.markets.rows.map((m) => ({ ...m, paragraphs: [] })) }, reports: b.view.reports.map((r) => ({ ...r, paragraph: null, title: 'Sample headline' })) },            // 기사 제목은 언어별로 나뉘지 않은 글자 하나다
});

// 있는 호에만 그리는 칸을 모두 채우고 뉴스는 싣지 않은 호. 늦게 냈고 한 번 고쳤다.
const T = (ko, en) => ({ ko, en });
const FACTS = { F901: T('중간 아래', 'below the middle'), F902: T('직전 23일 이상', 'prior state: 23+ days'), F903: T('중립 → 상승', 'neutral → higher'), F904: T('9.62% 내렸습니다', 'fell 9.62%'), F905: T('하락', 'down') };
const rich = (b, issue) => ({
  ...b, issue, display_id: issue.slice(5).replace('-', ''), edition: 'full', revision: 2, late: T('예정 시각보다 늦게 낸 호입니다.', 'This issue came out late.'), hyp: null, claims: [], results: [],
  paragraphs: b.paragraphs.filter((p) => p.kind !== 'news'), slots: { ...b.slots, ...FACTS },
  view: {
    ...b.view, reports: [],
    changes: { ...b.view.changes, how: T('견본 설명입니다.', 'Sample note.'),
      rows: [{ area: T('매크로', 'Macro'), name: T('신용(단기)', 'Credit (short term)'), change: T('{{F903}}', '{{F903}}'), held: T('{{F902}}', '{{F902}}'), basis: T('현재 종합 위치: {{F901}}', 'Overall position now: {{F901}}'), note: T('상태가 바뀜', 'State changed'), confirmed: true }, ...b.view.changes.rows] },
    macro: { ...b.view.macro, rows: b.view.macro.rows.map((r, i) => (i === 0 ? { ...r, term: T('단기만 보면 {{F903}}', 'Short term only: {{F903}}') } : r)) },   // 본체가 값을 비운 날에는 신용 줄이 없다. 늘 있는 첫 줄에 붙인다
    links: { title: T('이어서 볼 연결', 'Links to watch'), note: T('매매 권유가 아닙니다.', 'Not a suggestion to trade.'), rows: [{ lead: T('VIX', 'VIX'), follow: T('두산', 'Doosan'), text: T('VIX가 {{F904}}.', 'The VIX {{F904}}.') }] },
    next: { ...b.view.next, question: T('견본 질문일까요?', 'Is this a sample question?'), why: T('유동성의 방향은 {{F905}}입니다.', 'Liquidity is heading {{F905}}.') },
  },
});
const words = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();                    // 화면의 글자만

describe('축약판이 최신 호이고 최근 화 자료가 없을 때', () => {
  let dir;
  const html = (u) => fs.readFileSync(path.join(dir, 'dist', u, 'index.html'), 'utf8');
  const main = (u) => html(u).match(/<main>([\s\S]*?)<\/main>/)[1];
  const onward = (u) => main(u).match(/<section id="onward"[^>]*>[\s\S]*?<\/section>/)[0];
  const real = read(ROOT, 'index.json'), SHORT = '2099-01-01-AM', short = `briefing/${SHORT.toLowerCase()}`;
  const base = real.issues.find((x) => { const b = read(ROOT, `${x.issue.toLowerCase()}.json`); return b.edition === 'full' && !b.view.rest && b.view.reports.length; });   // 견본의 바탕은 가장 가까운 보통 호. 최신 호가 축약판이나 쉬는 호일 수 있다
  const FULL = '2098-12-31-PM', full = `briefing/${FULL.toLowerCase()}`;
  const issues = [{ ...base, issue: SHORT, display_id: '0101-AM', edition: 'compact' }, { ...base, issue: FULL, display_id: '1231-PM', revision: 2, late: T('늦음', 'late') }, ...real.issues];
  const off = ['31-AM', ...[30, 29, 28, 27, 26, 25, 24].flatMap((d) => [`${d}-PM`, `${d}-AM`])].map((d) => ({ issue: `2098-12-${d}`, display_id: `12${d}`, code: 'data', reason: T('데이터 조회 실패', 'data retrieval failed'), date: T(d, d), at: '2098-12-31T00:00:00Z' }));
  const section = (u, id) => main(u).match(new RegExp(`<section id="${id}"[^>]*>[\\s\\S]*?</section>`))?.[0];
  const posts = issues.flatMap(({ issue }) => ['', '-en'].map((sfx) => `briefing/${issue.toLowerCase()}${sfx}`));

  before(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'felpra-channels-'));
    for (const ent of fs.readdirSync(ROOT)) {
      if (['node_modules', 'dist', '.astro', '.git', 'tests'].includes(ent)) continue;
      fs.cpSync(path.join(ROOT, ent), path.join(dir, ent), { recursive: true });
    }
    fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(dir, 'node_modules'));
    fs.rmSync(path.join(dir, DATA, 'channels.json'), { force: true });
    fs.writeFileSync(path.join(dir, DATA, `${SHORT.toLowerCase()}.json`), JSON.stringify(compact(read(ROOT, `${base.issue.toLowerCase()}.json`), SHORT)));
    fs.writeFileSync(path.join(dir, DATA, `${FULL.toLowerCase()}.json`), JSON.stringify(rich(read(ROOT, `${base.issue.toLowerCase()}.json`), FULL)));
    fs.writeFileSync(path.join(dir, DATA, 'index.json'), JSON.stringify({ ...real, issues, skipped: [...off, ...real.skipped] }));
    for (const c of ['market', 'spotlight']) {                          // 보관 글은 몇 편만 남겨 빌드를 줄인다
      const d = path.join(dir, 'src/content', c), all = fs.readdirSync(d).filter((n) => n.endsWith('.md')).sort();
      all.slice(0, -6).forEach((n) => fs.rmSync(path.join(d, n)));
    }
    const r = spawnSync('npm', ['run', 'build'], { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 600_000 });
    if (r.status !== 0) throw new Error(`build failed (status ${r.status})\n${`${r.stdout ?? ''}${r.stderr ?? ''}`.slice(-4000)}`);
  });
  after(() => { if (dir) fs.rmSync(dir, { recursive: true, force: true }); });

  test('메인과 브리핑마다 방송, Threads, 인스타툰으로 이어진다', () => {
    for (const u of ['', 'en', ...posts]) assert.deepEqual(hrefs(onward(u)), [LIVE(u), THREADS, INSTA], u || '/');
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
    assert.ok(main(full).includes('class="bf-carry"') && main(`${full}-en`).includes('class="bf-carry"'), full);
    for (const { issue } of real.issues) {                               // 질문이 있는 호에는 그리고, 없는 호에는 그리지 않는다
      const has = Boolean(read(ROOT, `${issue.toLowerCase()}.json`).view.next.question);
      for (const sfx of ['', '-en']) assert.equal(main(`briefing/${issue.toLowerCase()}${sfx}`).includes('class="bf-carry"'), has, `${issue}${sfx}`);
    }
  });
  test('옮긴 문장이 없는 뉴스에는 기사 제목이 보이고, 짧게 옮겼다고 적지 않는다', () => {
    for (const u of posts) {
      const { reports } = read(dir, `${u.slice('briefing/'.length).replace(/-en$/, '')}.json`).view, s = words(section(u, 'news') ?? '');
      for (const r of reports.filter((x) => !x.paragraph)) assert.ok(r.title && s.includes(r.title.replace(/\s+/g, ' ').trim()), `${u} ${r.title}`);
      if (reports.length && reports.every((r) => !r.paragraph)) assert.doesNotMatch(main(u), /짧게 옮긴|Short summaries of press/, u);
    }
    assert.ok(section(short, 'news').includes('Sample headline'));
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
  test('첫 화면은 최신 호와 지난 브리핑 목록으로 시작한다', () => {
    for (const [u, sfx] of [['', ''], ['en', '-en']]) {
      const s = main(u), top = s.match(/<article class="bf-new">[\s\S]*?<\/article>/)[0], past = section(u, 'past');
      assert.deepEqual([...new Set(hrefs(top))], [`/${short}${sfx}/`], u || '/');                    // 최신 호 하나만 크게
      assert.ok(top.includes('0101-AM') && (top.match(/<li>/g) ?? []).length <= 3 && s.indexOf('class="bf-new"') < s.indexOf('id="past"'), u || '/');
      assert.deepEqual(hrefs(past), [`/${full}${sfx}/`, `${u && '/en'}/briefing/`], u || '/');         // 최신 호는 되풀이하지 않는다
      assert.deepEqual([...past.matchAll(/data-issue="([^"]+)"/g)].map((m) => m[1]), ['1231-PM', '1231-AM', ...[30, 29, 28, 27, 26, 25].flatMap((d) => [`12${d}-PM`, `12${d}-AM`])], u || '/');   // 이레치. 날짜 가운데서 끊지 않는다
      assert.doesNotMatch(s, /bf-bars|bf-claims|HYP-\d|undefined|null|\[object/, u || '/');              // 등락과 가설 표는 글과 점검 기록에서 본다
      assert.deepEqual([...s.matchAll(/<section id="([\w-]+)"/g)].map((m) => m[1]), ['past', 'checks', 'onward', 'connect'], u || '/');
      assert.ok(hrefs(section(u, 'checks')).includes(`${u && '/en'}/checks/`), u || '/');
    }
    assert.doesNotMatch(main('en'), /[가-힣]/);
  });
  test('목록의 줄에는 오전·오후, 제목, 꼬리표가 있고 건너뛴 호는 사유를 적는다', () => {
    const ko = words(section('', 'past')), en = words(section('en', 'past')), title = base.title;
    assert.ok(ko.includes(`오후 ${title.ko} 정정됨 늦게 냄 오전 발행하지 않음. 사유: 데이터 조회 실패`), ko.slice(0, 300));
    assert.ok(en.includes('PM ') && en.includes('corrected published late AM Not published. Reason: data retrieval failed'), en.slice(0, 300));
  });
  test('브리핑 목록은 달마다 묶고 모든 호를 보여 준다', () => {
    for (const [u, sfx] of [['briefing', ''], ['en/briefing', '-en']]) {
      const s = main(u);
      for (const { issue } of issues) assert.ok(hrefs(s).includes(`/briefing/${issue.toLowerCase()}${sfx}/`), `${u} ${issue}`);
      for (const { display_id } of off) assert.ok(s.includes(`data-issue="${display_id}"`), `${u} ${display_id}`);
      assert.deepEqual([...s.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].slice(0, 2).map((m) => m[1]), sfx ? ['January 2099', 'December 2098'] : ['2099년 1월', '2098년 12월'], u);
    }
  });
  test('유지 일수, 현재 종합 위치, 선행 연결, 질문의 근거는 있는 호에만 그린다', () => {
    assert.ok(words(section(full, 'changes')).includes('신용(단기) 현재 종합 위치: 중간 아래 중립 → 상승 ( 직전 23일 이상 ) 상태가 바뀜'), words(section(full, 'changes')).slice(0, 300));
    assert.ok(words(section(`${full}-en`, 'changes')).includes('Credit (short term) Overall position now: below the middle neutral → higher ( prior state: 23+ days ) State changed'));
    assert.ok(section(full, 'changes').includes('견본 설명입니다.') && section(full, 'macro').includes('단기만 보면 <span data-f="F903">중립 → 상승</span>'));
    assert.ok(words(section(full, 'links')).includes('VIX → 두산 VIX가 9.62% 내렸습니다 . 매매 권유가 아닙니다.') && words(section(`${full}-en`, 'links')).includes('VIX → Doosan'));
    assert.match(words(section(full, 'ask-next')), /유동성의 방향은 하락 ?입니다\. 견본 질문일까요\?/);                // 근거는 질문 바로 위
    for (const id of ['changes', 'macro', 'links', 'ask-next']) assert.ok(!/[가-힣]/.test(section(`${full}-en`, id)), id);
    assert.ok(!/undefined|null|\[object/.test(main(full) + main(`${full}-en`)));
    for (const u of posts.filter((p) => !p.startsWith(full))) {                                       // 새 칸이 없는 옛 호와 축약판도 그대로 그린다
      const { view } = read(dir, `${u.slice('briefing/'.length).replace(/-en$/, '')}.json`);
      assert.equal(!!section(u, 'links'), !!view.links, u);
      assert.equal(main(u).includes('class="bf-held"'), view.changes.rows.some((r) => r.held), u);
    }
  });
  test('뉴스를 싣지 않은 호에는 뉴스를 설명하는 말도 없다', () => {
    assert.ok(!section(full, 'news') && !section(`${full}-en`, 'news'));
    assert.doesNotMatch(main(full), /뉴스 보도|언론사|뉴스는 항목마다/);
    assert.doesNotMatch(main(`${full}-en`), /News report|News sources/);
    for (const u of posts.filter((p) => !p.startsWith(full))) {
      const n = read(dir, `${u.slice('briefing/'.length).replace(/-en$/, '')}.json`).view.reports.length;
      assert.equal(/뉴스는 항목마다|News sources are linked/.test(main(u)), n > 0, u);
    }
  });
  test('발행 확인이 읽는 표시가 모두 있다', () => {
    for (const u of posts) {
      assert.match(main(u), /data-briefing="[^"]+"/, u);
      assert.match(main(u), /<span data-f="F\d{3}">[^<]*<\/span>/, u);
      const ids = new Set([...main(u).matchAll(/<(?:section|details) id="([\w-]+)"/g)].map((m) => m[1]));
      const { rest } = read(dir, `${u.slice('briefing/'.length).replace(/-en$/, '')}.json`).view;                 // 쉬는 호는 실을 것이 있는 구역만 둔다
      for (const id of [...(rest ? [] : ['results', 'changes', 'markets', 'macro', 'edge']), 'next', 'schedule', 'ask-next', 'onward', 'limits', 'evidence']) assert.ok(ids.has(id), `${u} #${id}`);
    }
  });
});
