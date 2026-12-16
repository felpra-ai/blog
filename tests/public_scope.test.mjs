// 공개 범위 테스트 — 2026-12-14 트랙레코드 공개 종료 (src/lib/publicScope.mjs).
//
//   npm test            (= node --test tests/public_scope.test.mjs)
//
// 이 작업 트리는 건드리지 않는다: 프로젝트를 임시 폴더 두 곳에 복사해(node_modules 는 링크) 그 안에서 빌드한다.
//   A) 지금 소스 + 맥미니 게시기가 앞으로 커밋할 것(새 주간 트랙레코드 글·OG 이미지·alltime.json 갱신,
//      트랙레코드 링크가 붙은 새 매매일지와 그 CSV)
//   B) A + 트랙레코드 라우트가 되살아난 경우(옛 브랜치 병합 등: src/pages/_track-record → track-record)
// 확인: ① 직접 URL·파일 404(GitHub Pages 와 같은 규칙으로 해석) ② 피드·색인·llms.txt·태그·메뉴·사이트맵에 없음
//       ③ 다른 글 본문 링크 정리 ④ 매매일지·CSV·다른 글은 그대로.
// 임시 폴더를 남기려면 KEEP_SCOPE_TMP=1.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  RETIRED_REF_RE, isRetiredFile, isRetiredHref, publicCols, publicScopeGuard, rehypeRetiredLinks, sitemapAllows,
} from '../src/lib/publicScope.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://blog.felpra.ai';

// ── 단위 ──────────────────────────────────────────────────────────────────────────────

describe('isRetiredHref / isRetiredFile', () => {
  test('트랙레코드 주소·파일은 막는다', () => {
    for (const h of [
      '/track-record/', '/track-record', '/track-record/2/', '/track-record/all-time/', '/track-record/2026-12-07-weekly-hitrate/',
      '/en/track-record/', '/en/track-record/all-time/', '/og/track-record/x.jpg', '/track-record/?x=1', '/track-record#a',
      `${SITE}/track-record/all-time/`, `${SITE}/en/track-record/`, '//blog.felpra.ai/track-record/',
      '/track-record.json', '/data/track_record.csv',
    ]) assert.equal(isRetiredHref(h), true, h);
    for (const f of ['/data/alltime.json', '/alltime.csv', '/data/all-time.json']) assert.equal(isRetiredFile(f), true, f);
  });
  test('다른 주소·파일은 그대로', () => {
    for (const h of [
      '/', '/journal/', '/en/journal/', '/journal/2026-12-09-kr-journal/', '/data/journal/2026-12-09-kr.csv', '/market/',
      '/tags/track-record/', '/market/x-track-record/', '/track-records/', '/anchors/latest.json', 'https://felpra.ai/track-record/',
      '#track-record', '', undefined, null,
    ]) {
      assert.equal(isRetiredHref(h), false, String(h));
      if (typeof h === 'string' && h.startsWith('/')) assert.equal(isRetiredFile(h), false, h);
    }
  });
  test('텍스트 스캔 정규식', () => {
    assert.ok(RETIRED_REF_RE.test('<a href="/track-record/all-time/">'));
    assert.ok(RETIRED_REF_RE.test(`<loc>${SITE}/en/track-record/</loc>`));
    assert.ok(RETIRED_REF_RE.test(`content="${SITE}/og/track-record/a.jpg"`));
    assert.ok(!RETIRED_REF_RE.test('<a href="/tags/track-record/">'));
    assert.ok(!RETIRED_REF_RE.test('.fd-track-record{color:red}'));
    assert.ok(!RETIRED_REF_RE.test('{"c":"track-record"}'));
  });
  test('publicCols · sitemapAllows', () => {
    assert.deepEqual(publicCols(['track-record', 'market', 'journal']), ['market', 'journal']);
    assert.equal(sitemapAllows(`${SITE}/track-record/all-time/`), false);
    assert.equal(sitemapAllows(`${SITE}/journal/`), true);
  });
});

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const tx = (value) => ({ type: 'text', value });
const walkTree = (n, fn) => { fn(n); for (const c of n.children ?? []) walkTree(c, fn); };
const hrefsOf = (n) => { const o = []; walkTree(n, (x) => { if (x.tagName === 'a') o.push(x.properties.href); }); return o; };
const textOf = (n) => { let s = ''; walkTree(n, (x) => { if (x.type === 'text') s += x.value; }); return s; };

describe('rehypeRetiredLinks (본문 링크 정리)', () => {
  const tree = () => ({
    type: 'root',
    children: [
      el('p', {}, [el('strong', {}, [tx('연결된 기록')])]), tx('\n'),
      el('ul', {}, [tx('\n'),
        el('li', {}, [tx('직전 주간 트랙레코드: '), el('a', { href: '/track-record/2026-12-07-weekly-hitrate/' }, [tx('2026-12-07')])]), tx('\n'),
        el('li', {}, [tx('누적 트랙레코드: '), el('a', { href: '/track-record/all-time/' }, [tx('/track-record/all-time/')])]), tx('\n')]),
      tx('\n'),
      el('p', {}, [tx('문장 속 '), el('a', { href: `${SITE}/en/track-record/` }, [tx('트랙 레코드')]), tx(' 링크.')]),
      el('p', {}, [el('strong', {}, [tx('함께 보기')])]),
      el('ul', {}, [
        el('li', {}, [tx('시황: '), el('a', { href: '/market/' }, [tx('/market/')])]),
        el('li', {}, [tx('누적: '), el('a', { href: '/track-record/all-time/' }, [tx('x')])])]),
      { type: 'raw', value: '<p><a class="k" href="/track-record/all-time/">RAW</a> · <a href="/journal/">J</a></p>' },
      el('p', {}, [el('a', { href: '/tags/track-record/' }, [tx('#track-record')])]),
      el('p', {}, [tx('끝')]),
    ],
  });

  test('링크가 전부 트랙레코드인 목록과 그 굵은 제목 줄은 빠진다', () => {
    const t = tree(); rehypeRetiredLinks()(t);
    assert.ok(!textOf(t).includes('연결된 기록'));
    assert.ok(!textOf(t).includes('직전 주간 트랙레코드'));
    assert.equal(t.children.filter((c) => c.tagName === 'ul').length, 1);
  });
  test('섞인 목록은 트랙레코드 항목만, 문장 속 링크는 글자만 남는다', () => {
    const t = tree(); rehypeRetiredLinks()(t);
    const hs = hrefsOf(t);
    assert.ok(!hs.some(isRetiredHref), hs.join(' '));
    assert.ok(hs.includes('/market/'));
    assert.ok(hs.includes('/tags/track-record/'));
    assert.ok(textOf(t).includes('함께 보기'));
    assert.ok(textOf(t).includes('문장 속 트랙 레코드 링크.'));
    assert.ok(textOf(t).includes('끝'));
    const raw = t.children.find((c) => c.type === 'raw');
    assert.equal(raw.value, '<p>RAW · <a href="/journal/">J</a></p>');
  });
});

describe('publicScopeGuard (빌드 뒤 가드)', () => {
  test('공개 종료 경로·데이터 파일을 지우고, 남은 링크는 경고한다', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'felpra-guard-'));
    try {
      const put = (rel, body = 'x') => { const p = path.join(dir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); };
      put('track-record/index.html'); put('track-record/all-time/index.html'); put('en/track-record/index.html');
      put('og/track-record/a.jpg'); put('data/alltime.json', '{}'); put('track-record.json', '[]');
      put('journal/index.html', '<a href="/track-record/all-time/">old</a>'); put('data/journal/2026-12-09-kr.csv', 'symbol\n');
      put('tags/track-record/index.html', '<a href="/journal/x/">x</a>');
      const logs = { info: [], warn: [] };
      const logger = { info: (m) => logs.info.push(m), warn: (m) => logs.warn.push(m) };
      await publicScopeGuard().hooks['astro:build:done']({ dir: pathToFileURL(dir + '/'), logger });
      for (const rel of ['track-record', 'en/track-record', 'og/track-record', 'data/alltime.json', 'track-record.json']) {
        assert.equal(fs.existsSync(path.join(dir, rel)), false, rel);
      }
      for (const rel of ['journal/index.html', 'data/journal/2026-12-09-kr.csv', 'tags/track-record/index.html']) {
        assert.equal(fs.existsSync(path.join(dir, rel)), true, rel);
      }
      assert.ok(logs.warn.some((m) => m.includes('/journal/index.html')), logs.warn.join('\n'));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

// ── 빌드 (임시 복사본) ─────────────────────────────────────────────────────────────────

const FX = {
  trSlug: '2026-12-21-mapflow-weekly',
  trMark: 'SCOPE-FIXTURE-TR',
  allMark: 'SCOPE-FIXTURE-ALLTIME',
  tagOnlyTr: 'scope-fixture-only',
  jnSlug: '2026-12-21-crypto-mapflow-journal',
  jnMark: 'SCOPE-FIXTURE-JN',
  jnCsv: '/data/journal/2026-12-21-crypto-mapflow.csv',
};
const OG = `/og/track-record/${FX.trSlug}--orchestrator--02_sad.jpg`;

function trPost(en) {
  return `---
title: "2026-12-21 ${en ? 'Weekly Track Record' : '주간 트랙레코드'} — MapFlow (12-14~12-20) ${FX.trMark}"
date: 2026-12-21T08:00:00+09:00
description: "${FX.trMark} closed 100, win rate 40.0%"
category: track-record
markets: [kr, us, crypto]
tags: [track-record, weekly, mapflow, ${FX.tagOnlyTr}]
lang: ${en ? 'en' : 'ko'}
draft: false
data_as_of: 2026-12-20
metrics:
  closed_trades: 100
  win_rate_pct: 40.0
ogImage: ${OG}
altUrl: /track-record/${FX.trSlug}${en ? '' : '-en'}/
altLang: ${en ? 'ko' : 'en'}
---

${FX.trMark} — 공개되면 안 되는 주간 성적 본문.
`;
}

const JOURNAL = `---
title: "2026-12-21 코인 매매일지 — MapFlow 실험 장부 ${FX.jnMark}"
date: 2026-12-21T21:00:00+09:00
description: "${FX.jnMark} MapFlow 모의매매 롱 청산 3건."
category: journal
markets: [crypto]
tags: [journal, mapflow]
lang: ko
draft: false
data_as_of: 2026-12-21
---

${FX.jnMark} 본문. 문장 속 [누적 트랙레코드](/track-record/all-time/) 링크는 글자만 남는다.

[전체 롱 청산 거래 CSV](${FX.jnCsv})

**연결된 기록**
- 직전 주간 트랙레코드: [2026-12-21](/track-record/${FX.trSlug}/)
- 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)

**함께 보기**
- 같은 날 시황: [/market/](/market/)
- 누적 트랙레코드: [${SITE}/en/track-record/all-time/](${SITE}/en/track-record/all-time/)

<p class="raw-fixture">raw <a href="/track-record/all-time/">RAW-FIXTURE-LINK</a> end</p>

SCOPE-FIXTURE-END
`;

const SKIP = new Set(['node_modules', 'dist', '.astro', '.git', '.claude', 'tests']);

function makeCopy(name, { restoreRoutes }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `felpra-scope-${name}-`));
  for (const ent of fs.readdirSync(ROOT)) {
    if (SKIP.has(ent)) continue;
    fs.cpSync(path.join(ROOT, ent), path.join(dir, ent), { recursive: true });
  }
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(dir, 'node_modules'));
  const w = (rel, body) => { const p = path.join(dir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); };
  // 맥미니 게시기가 월요일에 커밋하는 것
  w(`src/content/track-record/${FX.trSlug}.md`, trPost(false));
  w(`src/content/track-record/${FX.trSlug}-en.md`, trPost(true));
  // 2026-12-16 부터 저장소에 트랙레코드 OG 이미지가 없다(.gitignore) — 아무 그림 바이트로 같은 자리에 넣는다
  w(`public${OG}`, fs.readFileSync(path.join(ROOT, 'public/og/default.png')));
  // 누적 데이터 — 2026-12-16 부터 저장소에 없다(.gitignore · 맥미니 갱신 꺼짐). 다시 들어와도 막히는지 합성 fixture 로 본다.
  const at = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/fixtures/alltime.fixture.json'), 'utf8'));
  at.generated_at = FX.allMark;
  w('src/data/alltime.json', JSON.stringify(at));
  // 매일 자동 게시되는 매매일지(트랙레코드 링크가 붙은 형태) + CSV
  w(`src/content/journal/${FX.jnSlug}.md`, JOURNAL);
  w(`public${FX.jnCsv}`, 'symbol,pnl_pct,holding_hours,entry_kst,exit_kst\nFIX,+1.00,2.0,2026-12-21 10:00,2026-12-21 12:00\n');
  if (restoreRoutes) {
    fs.cpSync(path.join(dir, 'src/pages/_track-record'), path.join(dir, 'src/pages/track-record'), { recursive: true });
    fs.cpSync(path.join(dir, 'src/pages/en/_track-record'), path.join(dir, 'src/pages/en/track-record'), { recursive: true });
  }
  return dir;
}

function build(dir) {
  const r = spawnSync('npm', ['run', 'build'], { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 600_000 });
  const out = `${r.stdout ?? ''}\n${r.stderr ?? ''}`;
  if (r.status !== 0) throw new Error(`build failed in ${dir} (status ${r.status})\n${out.slice(-4000)}`);
  return out;
}

function* files(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) yield* files(p); else yield p;
  }
}

/** GitHub Pages 처럼 주소 → 파일. 없으면 404. */
function serve(dist, url) {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  const rel = clean.replace(/^\/+/, '');
  const tries = clean.endsWith('/') ? [path.join(rel, 'index.html')] : [rel, `${rel}.html`, path.join(rel, 'index.html')];
  for (const t of tries) {
    const f = path.join(dist, t);
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return { status: 200, file: f };
  }
  return { status: 404 };
}
const read = (dist, url) => { const r = serve(dist, url); assert.equal(r.status, 200, url); return fs.readFileSync(r.file, 'utf8'); };
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const slugs = (dir, col) => fs.readdirSync(path.join(dir, 'src/content', col))
  .filter((n) => n.endsWith('.md') && !/^draft:\s*true\s*$/m.test(fs.readFileSync(path.join(dir, 'src/content', col, n), 'utf8').split(/^---$/m)[1] ?? ''))
  .map((n) => n.replace(/\.md$/, ''));

const TEXT = /\.(?:html|xml|json|txt|js|css|webmanifest)$/i;

function retiredUrls(dir) {
  const urls = ['/track-record/', '/track-record', '/track-record/2/', '/track-record/all-time/', '/track-record/all-time',
    '/en/track-record/', '/en/track-record/2/', '/en/track-record/all-time/', '/og/track-record/'];
  for (const s of slugs(dir, 'track-record')) urls.push(`/track-record/${s}/`, `/track-record/${s}`);
  for (const f of fs.readdirSync(path.join(dir, 'public/og/track-record'))) urls.push(`/og/track-record/${f}`);
  return urls;
}

function commonExposureChecks(name, get) {
  test(`[${name}] 직접 URL·파일: 트랙레코드 목록·주간 글·누적·OG 이미지 전부 404`, () => {
    const { dir, dist } = get();
    const urls = retiredUrls(dir);
    assert.ok(urls.includes(`/track-record/${FX.trSlug}/`) && urls.includes(OG), '게시기 픽스처 포함');
    // 2026-12-16 부터 실제 주간 글은 저장소에 없다(.gitignore): 고정 9 + 게시기 픽스처 ko·en 4 + OG 1 = 14.
    // 맥미니 로컬 클론에서는 무시된 실제 글·OG 까지 더해져 100 을 넘는다.
    assert.ok(urls.length >= 14, String(urls.length));
    const served = urls.filter((u) => serve(dist, u).status !== 404);
    assert.deepEqual(served, []);
    for (const rel of ['track-record', 'en/track-record', 'og/track-record']) assert.equal(fs.existsSync(path.join(dist, rel)), false, rel);
    const leaked = [...files(dist)].map((f) => '/' + path.relative(dist, f).split(path.sep).join('/')).filter(isRetiredFile);
    assert.deepEqual(leaked, []);
  });

  test(`[${name}] 어떤 공개 파일도 트랙레코드 주소·성적 본문·누적 데이터를 담지 않는다`, () => {
    const { dist } = get();
    const bad = [];
    for (const f of files(dist)) {
      if (!TEXT.test(f)) continue;
      const s = fs.readFileSync(f, 'utf8');
      const rel = path.relative(dist, f);
      if (RETIRED_REF_RE.test(s)) bad.push(`${rel}: ${s.match(RETIRED_REF_RE)[0]}`);
      if (s.includes(FX.trMark)) bad.push(`${rel}: ${FX.trMark}`);
      if (s.includes(FX.allMark)) bad.push(`${rel}: ${FX.allMark}`);
    }
    assert.deepEqual(bad.slice(0, 20), []);
  });

  test(`[${name}] 사이트맵·피드·색인·llms.txt·태그에 트랙레코드 없음`, () => {
    const { dist } = get();
    const maps = fs.readdirSync(dist).filter((n) => /^sitemap.*\.xml$/.test(n));
    assert.ok(maps.includes('sitemap-index.xml'));
    const locs = maps.flatMap((n) => [...fs.readFileSync(path.join(dist, n), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    assert.deepEqual(locs.filter(isRetiredHref), []);
    for (const u of [`${SITE}/journal/`, `${SITE}/en/journal/`, `${SITE}/journal/${FX.jnSlug}/`]) assert.ok(locs.includes(u), u);

    for (const feed of ['/rss.xml', '/en/rss.xml']) {
      const x = read(dist, feed);
      assert.ok(!x.includes('<category>track-record</category>'), feed);
      assert.ok(!/verified track record/i.test(x), feed);
    }
    assert.ok(read(dist, '/rss.xml').includes(`${SITE}/journal/${FX.jnSlug}/`));

    for (const idx of ['/posts.json', '/en/posts.json']) {
      const list = JSON.parse(read(dist, idx));
      assert.deepEqual(list.filter((e) => e.c === 'track-record'), [], idx);
      assert.ok(list.some((e) => e.c === 'journal'), idx);
    }
    assert.ok(JSON.parse(read(dist, '/posts.json')).some((e) => e.c === 'journal' && e.s === FX.jnSlug));

    const llms = read(dist, '/llms.txt');
    assert.ok(!/track record/i.test(llms));
    assert.ok(llms.includes(`${SITE}/en/journal/`));

    assert.equal(serve(dist, `/tags/${FX.tagOnlyTr}/`).status, 404);
    assert.equal(serve(dist, `/en/tags/${FX.tagOnlyTr}/`).status, 404);
    assert.equal(serve(dist, '/tags/hitrate/').status, 404);
  });

  test(`[${name}] 메뉴(상단·펼침·하단)·홈·소개에 트랙레코드 없음, 매매일지 메뉴는 있음`, () => {
    const { dist } = get();
    for (const [url, j] of [['/', '/journal/'], ['/en/', '/en/journal/'], ['/about/', '/journal/'], ['/en/about/', '/en/journal/']]) {
      const h = read(dist, url);
      const nav = h.match(/<nav class="blog-subnav"[\s\S]*?<\/nav>/)?.[0] ?? '';
      const foot = h.match(/<footer class="oqz-footer">[\s\S]*?<\/footer>/)?.[0] ?? '';
      assert.ok(nav.includes(`href="${j}"`), `${url} menu journal`);
      assert.ok(!/트랙 ?레코드|Track Record|전체 기간 성적|All-time record|성적·검증|Results &amp; proof/.test(nav + foot), `${url} menu`);
      assert.ok(!/data-val="track-record"/.test(h), `${url} filter chip`);
    }
  });

  test(`[${name}] 매매일지 /journal/ · /en/journal/ 와 글·CSV 는 그대로, 새 자동 게시도 나간다`, () => {
    const { dir, dist } = get();
    assert.equal(serve(dist, '/journal/').status, 200);
    assert.equal(serve(dist, '/en/journal/').status, 200);
    const missing = slugs(dir, 'journal').filter((s) => serve(dist, `/journal/${s}/`).status !== 200);
    assert.deepEqual(missing, []);
    const csvDir = path.join(dir, 'public/data/journal');
    const csvs = fs.readdirSync(csvDir).filter((n) => n.endsWith('.csv'));
    assert.ok(csvs.length > 300, String(csvs.length));
    const diff = csvs.filter((n) => { const d = path.join(dist, 'data/journal', n); return !fs.existsSync(d) || sha(d) !== sha(path.join(csvDir, n)); });
    assert.deepEqual(diff, []);
    // 기존 매매일지: CSV 링크·면책 그대로, '연결된 기록 · 누적 트랙레코드' 줄만 빠짐
    const old = read(dist, '/journal/2026-12-09-kr-journal/');
    assert.ok(old.includes('href="/data/journal/2026-12-09-kr.csv"'));
    assert.ok(old.includes('투자 자문이 아닙니다'));
    assert.ok(!old.includes('연결된 기록'));
    assert.ok(old.includes('일일 시황·매매일지·트랙레코드'), '글자 언급은 건드리지 않는다');
    // 새로 자동 게시된 매매일지
    const fresh = read(dist, `/journal/${FX.jnSlug}/`);
    assert.ok(fresh.includes(FX.jnMark) && fresh.includes('SCOPE-FIXTURE-END'));
    assert.ok(fresh.includes(`href="${FX.jnCsv}"`));
    assert.ok(fresh.includes('문장 속 누적 트랙레코드 링크는 글자만 남는다'));
    assert.ok(!fresh.includes('연결된 기록') && !fresh.includes('직전 주간 트랙레코드'));
    assert.ok(fresh.includes('함께 보기') && fresh.includes('href="/market/"'));
    assert.ok(fresh.includes('RAW-FIXTURE-LINK') && !fresh.includes('href="/track-record/all-time/"'));
    assert.ok(read(dist, '/journal/').includes(`href="/journal/${FX.jnSlug}/"`));
    assert.ok(read(dist, '/').includes(`href="/journal/${FX.jnSlug}/"`), '홈 최신 리포트 카드');
  });

  test(`[${name}] 시황·스포트라이트·툰·앵커 등 다른 글은 모두 빌드된다`, () => {
    const { dir, dist } = get();
    for (const col of ['market', 'spotlight', 'toon']) {
      const missing = slugs(dir, col).filter((s) => serve(dist, `/${col}/${s}/`).status !== 200);
      assert.deepEqual(missing, [], col);
    }
    for (const u of ['/market/', '/en/market/', '/spotlight/', '/en/spotlight/', '/methodology/', '/en/methodology/',
      '/corrections/', '/en/corrections/', '/anchors/', '/en/anchors/', '/market/compare/', '/anchors/latest.json']) {
      assert.equal(serve(dist, u).status, 200, u);
    }
    const anchorsSrc = fs.readdirSync(path.join(dir, 'public/anchors'));
    assert.deepEqual(anchorsSrc.filter((n) => !fs.existsSync(path.join(dist, 'anchors', n))), []);
  });
}

describe('공개 빌드 A — 지금 소스 + 게시기가 앞으로 커밋할 것', () => {
  let ctx;
  before(() => {
    const dir = makeCopy('a', { restoreRoutes: false });
    const log = build(dir);
    ctx = { dir, dist: path.join(dir, 'dist'), log };
  });
  after(() => { if (ctx && !process.env.KEEP_SCOPE_TMP) fs.rmSync(ctx.dir, { recursive: true, force: true }); });

  test('[A] 트랙레코드 라우트는 아예 빌드되지 않고, 가드는 public 에서 복사된 OG 이미지만 지운다', () => {
    assert.ok(!/src\/pages\/(en\/)?_?track-record\//.test(ctx.log), '라우트 빌드 로그');
    assert.match(ctx.log, /공개 종료 경로 제거: \/og\/track-record\//);
    assert.ok(!/공개 종료 경로 제거: \/(en\/)?track-record\//.test(ctx.log));
    assert.match(ctx.log, /\[public-scope\] 공개 종료 경로·링크 없음/);
  });
  commonExposureChecks('A', () => ctx);
});

describe('공개 빌드 B — 트랙레코드 라우트가 되살아난 경우', () => {
  let ctx;
  before(() => {
    const dir = makeCopy('b', { restoreRoutes: true });
    const log = build(dir);
    ctx = { dir, dist: path.join(dir, 'dist'), log };
  });
  after(() => { if (ctx && !process.env.KEEP_SCOPE_TMP) fs.rmSync(ctx.dir, { recursive: true, force: true }); });

  test('[B] 되살아난 라우트가 만든 페이지를 가드가 dist 에서 지운다', () => {
    assert.match(ctx.log, /src\/pages\/track-record\/all-time\.astro/, '라우트가 실제로 렌더됐다');
    assert.match(ctx.log, /공개 종료 경로 제거: \/track-record\//);
    assert.match(ctx.log, /공개 종료 경로 제거: \/en\/track-record\//);
  });
  commonExposureChecks('B', () => ctx);
});

// ── 매매일지 장부 구분 (2026-12-14 16:51 사용자 결정) ─────────────────────────────────────
// 검증용 모의매매 일지 = 시장별 첫 공개 회차 이후 진입분 · 비용 차감 뒤 한 기준(본문·목록·CSV·회고) · 독자 글자에 내부 코드명 없음.
// 이전 장부 일지·CSV 는 비용 차감 전 표기 그대로. 주소·슬러그·CSV 파일명(…-mapflow…)은 내부 식별자라 그대로 둔다.

describe('매매일지 장부 구분', () => {
  const J = path.join(ROOT, 'src/content/journal');
  const D = path.join(ROOT, 'public/data/journal');
  const FIRST_PUBLIC = { crypto: '2026-12-11T18:02:46+09:00', kr: '2026-12-11T18:07:40+09:00', us: '2026-12-11T18:10:27+09:00' };
  const NEW_HEAD = 'symbol,pnl_pct_after_costs,holding_hours,entry_kst,exit_kst';

  test('검증용 모의매매 CSV = 비용 차감 뒤 5열 · 첫 공개 회차 정각 이후 진입분만 · 글 건수와 같음', () => {
    const files = fs.readdirSync(D).filter((f) => /-mapflow\.csv$/.test(f));
    assert.ok(files.length >= 4);
    for (const f of files) {
      const [head, ...rows] = fs.readFileSync(path.join(D, f), 'utf8').trimEnd().split('\n');
      assert.equal(head, NEW_HEAD, f);
      const m = f.match(/^\d{4}-\d{2}-\d{2}-(crypto|kr|us)-mapflow\.csv$/)[1];
      for (const r of rows) assert.ok(Date.parse(r.split(',')[3]) >= Date.parse(FIRST_PUBLIC[m]), `${f}: ${r}`);
      const md = fs.readFileSync(path.join(J, f.replace('-mapflow.csv', '-mapflow-journal.md')), 'utf8');
      assert.equal(Number(md.match(/^\s+closed_trades: (\d+)$/m)[1]), rows.length, f);
    }
  });

  test('검증용 모의매매 글: 독자 글자에 내부 코드명 없음 · 비용 차감 뒤 · 정정 이력 유지', () => {
    const files = fs.readdirSync(J).filter((f) => /-mapflow-journal(?:-en)?\.md$/.test(f));
    assert.ok(files.length >= 8);
    for (const f of files) {
      const md = fs.readFileSync(path.join(J, f), 'utf8');
      const en = f.endsWith('-en.md');
      const visible = md.replace(/\]\([^)]*\)/g, '')
        .replace(/^\s*(altUrl|policy_version|source|ogImage|public_from):.*$/gm, '')
        .replace(/\/[\w/.-]*mapflow[\w/.-]*/g, '');
      assert.doesNotMatch(visible, /mapflow|signal_engine|cutover|엔진|engine/i, f);
      assert.match(md, en ? /after costs/ : /비용 차감 뒤/, f);
      assert.match(md, en ? /Validation paper trading/ : /검증용 모의매매/, f);
      assert.doesNotMatch(md, /pnl_pct_before_costs/, f);
    }
  });

  test('이전 장부 일지·CSV 는 비용 차감 전 표기 그대로 (새 문구 · 새 CSV 열 없음)', () => {
    const csvs = fs.readdirSync(D).filter((f) => /^\d{4}-\d{2}-\d{2}-(crypto|kr|us)\.csv$/.test(f));
    assert.ok(csvs.length > 100);
    for (const f of csvs) assert.match(fs.readFileSync(path.join(D, f), 'utf8').split('\n')[0], /^symbol,pnl_pct,/, f);
    for (const f of fs.readdirSync(J).filter((x) => /-journal(?:-en)?\.md$/.test(x) && !/mapflow/.test(x))) {
      assert.doesNotMatch(fs.readFileSync(path.join(J, f), 'utf8'), /검증용 모의매매|Validation paper trading|pnl_pct_after_costs/, f);
    }
  });

  test('목록 칩: 같은 날 · 같은 시장에 두 장부가 있을 때만 일반어로 구분', async () => {
    const { renderDays, groupDays } = await import('../src/components/feedCore.ts');
    const E = (d, s, m = 'crypto') => ({ d, c: 'journal', m: [m], s, t: `${d} ${s}`, a: d });
    const days = groupDays([E('2026-12-12', '2026-12-12-crypto-mapflow-journal'),
      E('2026-12-11', '2026-12-11-crypto-mapflow-journal'), E('2026-12-11', '2026-12-11-crypto-journal'),
      E('2026-12-11', '2026-12-11-kr-journal', 'kr')]);
    const ko = renderDays(days, 'ko');
    assert.match(ko, />코인 · 검증용 모의매매</);
    assert.match(ko, />코인 · 이전 장부</);
    assert.match(ko, />국장</);
    assert.equal((ko.match(/검증용 모의매매/g) ?? []).length, 2);     // 12-11 칩 글자 + aria-label 한 쌍뿐(12-12 는 시장 이름만)
    assert.doesNotMatch((ko + renderDays(days, 'en')).replace(/href="[^"]*"/g, ''), /mapflow/i);   // 주소(내부 식별자)만 예외
    assert.match(renderDays(days, 'en'), />Crypto · validation paper trading</);
  });
});
