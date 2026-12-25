// 공개 범위 시험 — 공개를 끝낸 매매일지·트랙레코드·툰이 다시 들어와도 사이트에 나오지 않는지 본다 (src/lib/publicScope.mjs).
//
//   npm test
//
// 작업 트리는 건드리지 않는다: 프로젝트를 임시 폴더에 복사해(node_modules 는 링크) 자료와 라우트를 되살린 채 빌드한다.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  RETIRED_REF_RE, isRetiredFile, isRetiredHref, publicCols, publicScopeGuard, rehypeRetiredLinks, sitemapAllows,
} from '../src/lib/publicScope.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://blog.felpra.ai';

describe('주소 규칙', () => {
  test('공개를 끝낸 주소와 파일은 막는다', () => {
    for (const c of ['track-record', 'journal', 'toon']) {
      for (const h of [`/${c}/`, `/${c}`, `/${c}/2/`, `/${c}/2026-12-07-x/`, `/en/${c}/`, `/og/${c}/x.jpg`, `/data/${c}/x.csv`, `/${c}/?x=1`, `/${c}#a`,
        `${SITE}/${c}/`, `${SITE}/en/${c}/`, `//blog.felpra.ai/${c}/`, `/${c}.json`]) assert.equal(isRetiredHref(h), true, h);
    }
    for (const f of ['/data/track_record.csv', '/data/alltime.json', '/alltime.csv', '/data/all-time.json']) assert.equal(isRetiredFile(f), true, f);
  });
  test('다른 주소와 파일은 그대로', () => {
    for (const h of ['/', '/market/', '/en/spotlight/', '/briefing/2026-12-26-am/', '/tags/journal/', '/tags/track-record/', '/tags/toon/', '/journals/', '/toons/', '/anchors/latest.json',
      'https://example.com/journal/', 'https://felpra.ai/track-record/', undefined, null, '']) {
      assert.equal(isRetiredHref(h), false, String(h));
    }
  });
  test('글자 속 주소 찾기', () => {
    assert.ok(RETIRED_REF_RE.test('<a href="/journal/2026-12-09-kr-journal/">'));
    assert.ok(RETIRED_REF_RE.test(`<loc>${SITE}/en/track-record/</loc>`));
    assert.ok(RETIRED_REF_RE.test('href="/data/journal/x.csv"'));
    assert.ok(RETIRED_REF_RE.test('<img src="/toon/2026-12-04-us/01.webp">'));
    for (const s of ['<a href="/tags/journal/">', '.fd-journal{color:red}', '{"c":"journal"}', 'https://example.com/journal/']) assert.ok(!RETIRED_REF_RE.test(s), s);
  });
  test('목록과 사이트맵', () => {
    assert.deepEqual(publicCols(['track-record', 'market', 'journal', 'toon', 'spotlight']), ['market', 'spotlight']);
    assert.equal(sitemapAllows(`${SITE}/journal/`), false);
    assert.equal(sitemapAllows(`${SITE}/market/`), true);
  });
});

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const tx = (value) => ({ type: 'text', value });
const walk = (n, fn) => { fn(n); for (const c of n.children ?? []) walk(c, fn); };
const textOf = (n) => { let s = ''; walk(n, (x) => { if (x.type === 'text') s += x.value; }); return s; };
const hrefsOf = (n) => { const o = []; walk(n, (x) => { if (x.tagName === 'a') o.push(x.properties.href); }); return o; };

test('본문 링크: 전부 끝난 주소인 목록은 제목째 빠지고, 문장 속 링크는 글자만 남는다', () => {
  const t = { type: 'root', children: [
    el('p', {}, [el('strong', {}, [tx('연결된 기록')])]),
    el('ul', {}, [el('li', {}, [tx('같은 날: '), el('a', { href: '/journal/x/' }, [tx('일지')])])]),
    el('p', {}, [tx('문장 속 '), el('a', { href: `${SITE}/en/track-record/` }, [tx('기록')]), tx(' 링크.')]),
    el('p', {}, [el('strong', {}, [tx('함께 보기')])]),
    el('ul', {}, [el('li', {}, [el('a', { href: '/market/' }, [tx('시황')])]), el('li', {}, [el('a', { href: '/journal/' }, [tx('일지 목록')])])]),
    { type: 'raw', value: '<p><a href="/journal/">RAW</a> · <a href="/market/">M</a></p>' },
  ] };
  rehypeRetiredLinks()(t);
  assert.deepEqual(hrefsOf(t), ['/market/']);
  assert.ok(!textOf(t).includes('연결된 기록') && !textOf(t).includes('일지'));
  assert.ok(textOf(t).includes('문장 속 기록 링크.') && textOf(t).includes('함께 보기'));
  assert.equal(t.children.at(-1).value, '<p>RAW · <a href="/market/">M</a></p>');
});

test('빌드 뒤 가드: 끝난 경로와 자료를 지우고 남은 링크는 경고한다', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'felpra-guard-'));
  try {
    const put = (rel, body = 'x') => { const p = path.join(dir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); };
    const gone = ['journal/index.html', 'en/journal/index.html', 'og/journal/a.png', 'data/journal/x.csv', 'track-record/index.html', 'data/alltime.json'];
    gone.forEach((f) => put(f));
    put('market/index.html', '<a href="/journal/x/">x</a>');
    put('tags/journal/index.html', '<a href="/market/">x</a>');
    const warn = [];
    await publicScopeGuard().hooks['astro:build:done']({ dir: pathToFileURL(dir + '/'), logger: { info() {}, warn: (m) => warn.push(m) } });
    for (const rel of gone) assert.equal(fs.existsSync(path.join(dir, rel)), false, rel);
    for (const rel of ['market/index.html', 'tags/journal/index.html']) assert.equal(fs.existsSync(path.join(dir, rel)), true, rel);
    assert.ok(warn.some((m) => m.includes('/market/index.html')), warn.join('\n'));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

// ── 되살아난 경우의 실제 빌드 ─────────────────────────────────────────────────────────
const MARK = 'SCOPE-FIXTURE-RESULT';
const post = (col) => `---
title: "${MARK} ${col}"
date: 2026-12-24T21:00:00+09:00
description: "${MARK}"
category: market
markets: [crypto]
tags: [scope-only-${col}]
lang: ko
---

${MARK} 본문
`;
const LINKER = `---
title: "SCOPE-LINKER"
date: 2026-12-24T21:00:00+09:00
description: "링크 시험"
category: market
markets: [crypto]
lang: ko
---

문장 속 [지난 일지](/journal/2026-12-24-x/) 링크.
`;
const PAGE = `---
import { getCollection } from 'astro:content';
export async function getStaticPaths() { return (await getCollection('COL')).map((p) => ({ params: { slug: p.slug }, props: { p } })); }
const { Content } = await Astro.props.p.render();
---
<h1>{Astro.props.p.data.title}</h1><Content />
`;

describe('되살아난 자료와 라우트로 빌드', () => {
  let dir, dist, log;
  before(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'felpra-scope-'));
    for (const ent of fs.readdirSync(ROOT)) {
      if (['node_modules', 'dist', '.astro', '.git', 'tests'].includes(ent)) continue;
      fs.cpSync(path.join(ROOT, ent), path.join(dir, ent), { recursive: true });
    }
    fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(dir, 'node_modules'));
    const w = (rel, body) => { const p = path.join(dir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); };
    for (const c of ['journal', 'track-record', 'toon']) {
      w(`src/content/${c}/2026-12-24-x.md`, post(c));
      w(`src/pages/${c}/[slug].astro`, PAGE.replace('COL', c));
      w(`public/og/${c}/x.png`, 'x');
      w(`public/data/${c}/x.csv`, MARK);
    }
    w('src/content/market/2026-12-24-scope-linker.md', LINKER);
    w('src/data/briefing/channels.json', JSON.stringify({ toons: [{ label: '1화', title: 'SCOPE-TOON', at: '2026-12-25T00:04:10Z', url: 'https://www.instagram.com/p/SCOPE/' }] }));
    const cfg = path.join(dir, 'src/content/config.ts');
    fs.writeFileSync(cfg, fs.readFileSync(cfg, 'utf8').replace('export const collections = {', "export const collections = {\n  journal: market,\n  'track-record': market,\n  toon: market,"));
    const r = spawnSync('npm', ['run', 'build'], { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 600_000 });
    log = `${r.stdout ?? ''}\n${r.stderr ?? ''}`;
    if (r.status !== 0) throw new Error(`build failed (status ${r.status})\n${log.slice(-4000)}`);
    dist = path.join(dir, 'dist');
  });
  after(() => { if (dir) fs.rmSync(dir, { recursive: true, force: true }); });

  const all = () => fs.readdirSync(dist, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.join(e.parentPath ?? e.path, e.name));

  test('라우트가 실제로 만들어졌고 가드가 지웠다', () => {
    for (const c of ['journal', 'track-record', 'toon']) {
      assert.match(log, new RegExp(`공개 종료 경로 제거: /${c}/`));
      for (const d of [c, `en/${c}`, `og/${c}`, `data/${c}`]) assert.equal(fs.existsSync(path.join(dist, d)), false, d);
    }
  });
  test('어떤 공개 파일에도 본문·주소가 없다', () => {
    const bad = all().filter((f) => /\.(?:html|xml|json|txt|js|css|csv)$/.test(f)).filter((f) => { const s = fs.readFileSync(f, 'utf8'); return s.includes(MARK) || RETIRED_REF_RE.test(s); });
    assert.deepEqual(bad.map((f) => path.relative(dist, f)), []);
  });
  test('그 글에만 있던 태그 쪽도 없다', () => {
    for (const c of ['journal', 'track-record', 'toon']) assert.equal(fs.existsSync(path.join(dist, 'tags', `scope-only-${c}`)), false);
  });
  test('인스타툰 최근 화는 국문 화면의 이어서 보기에만 나온다', () => {
    const html = (u) => fs.readFileSync(path.join(dist, u, 'index.html'), 'utf8');
    for (const u of ['', 'briefing/2026-12-25-pm']) assert.ok(html(u).includes('SCOPE-TOON') && html(u).includes('https://www.instagram.com/p/SCOPE/'), u);
    for (const u of ['en', 'briefing/2026-12-25-pm-en']) assert.ok(!html(u).includes('SCOPE'), u);
  });
  test('다른 글은 그대로 나온다', () => {
    const page = fs.readFileSync(path.join(dist, 'market/2026-12-24-scope-linker/index.html'), 'utf8');
    assert.ok(page.includes('문장 속 지난 일지 링크.'));
    for (const c of ['market', 'spotlight']) {
      const miss = fs.readdirSync(path.join(dir, 'src/content', c)).filter((n) => n.endsWith('.md') && !fs.existsSync(path.join(dist, c, n.slice(0, -3), 'index.html')));
      assert.deepEqual(miss, [], c);
    }
    for (const u of ['', 'en', 'archive', 'en/archive', 'methodology', 'en/methodology', 'corrections', 'en/corrections', 'anchors', 'market/compare', 'en/market/compare']) assert.ok(fs.existsSync(path.join(dist, u, 'index.html')), u);
  });
});
