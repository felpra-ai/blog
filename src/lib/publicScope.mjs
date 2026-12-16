// 공개 범위 — 공개 빌드(dist)에 무엇을 내보내지 않는지 한 곳에서 정한다.
//
// 2026-12-14 사용자 결정: 트랙레코드(성적 전용) 공개 종료 — 블로그·MCP 둘 다. 이 파일은 블로그 쪽.
//   막는 것: KO/EN 트랙레코드 목록·주간 글·누적(all-time) 페이지, 그 OG 이미지, 피드·색인·llms.txt·
//            태그·메뉴·사이트맵에서의 노출, 다른 글 본문에서 그 주소로 가는 링크.
//   남기는 것: 라우트 소스(src/pages/_track-record), Git 이력, 스포트라이트 이력(data/spotlight_history.jsonl).
//            매매일지(/journal/ · /en/journal/)와 그 CSV(/data/journal/), 시황·스포트라이트·앵커 등 다른 글은 그대로.
//   2026-12-16 사용자 "트랙레코드는 제거해줘": 저장소가 공개라 소스도 뺐다(.gitignore) — src/data/alltime.json
//            (운영자 전용 MDD·샤프·월별) · src/content/track-record(주간 글) · public/og/track-record ·
//            data/calibration_history.jsonl. 맥미니 생성도 기본 꺼짐(settings.mac_admin_blog_alltime ·
//            mac_admin_blog_track_record). 맥미니 로컬 클론에는 무시된 파일로 남아 있다.
// 그래도 다시 들어올 때를 대비해 빌드 단계(feedData·피드·태그·rehype·사이트맵·빌드 뒤 가드)의 차단은 유지한다.
// 다시 공개하려면: 공개 재개 결정 → .gitignore 에서 빼고, RETIRED_COLS 에서 빼고, src/pages/_track-record → track-record.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** 공개 빌드에서 빼는 콘텐츠 컬렉션. */
export const RETIRED_COLS = ['track-record'];

/** 컬렉션 목록에서 공개하지 않는 것을 뺀다. 목록을 하드코딩한 곳도 이 함수를 거치게 한다. */
export function publicCols(cols) {
  return cols.filter((c) => !RETIRED_COLS.includes(c));
}

/** 빌드 결과에서 통째로 지우는 디렉터리 (dist 기준). public/og/track-record 는 public 복사로 들어온다. */
export const RETIRED_DIRS = ['track-record', 'en/track-record', 'og/track-record'];

const ORIGIN = /^(?:https?:)?\/\/blog\.felpra\.ai(?=[/?#]|$)/i;
// /track-record/… · /en/track-record/… · /og/track-record/… 와, 같은 이름의 직접 파일(/track-record.json · /data/track_record.csv 등)
const RETIRED_PATH = /^\/(?:en\/|og\/|data\/)?track[-_]record(?:[/?#.]|$)/;
// 누적 성적 데이터 직접 파일 — 지금은 없다(alltime.json 은 src/data 라 서빙되지 않음). public 에 들어와도 내보내지 않는다.
const RETIRED_FILE = /(?:^|\/)(?:all-?time|track[-_]record)[^/]*\.(?:json|csv|tsv|xml|txt)$/i;

/** 공개를 끝낸 주소인가 — 사이트 상대 경로·blog.felpra.ai 절대 주소 모두. */
export function isRetiredHref(href) {
  if (typeof href !== 'string') return false;
  const p = href.trim().replace(ORIGIN, '') || '/';
  return RETIRED_PATH.test(p);
}

/** dist 안의 파일(사이트 루트 기준 경로)을 내보내지 않아야 하는가. */
export function isRetiredFile(rel) {
  return isRetiredHref(rel) || RETIRED_FILE.test(rel);
}

/** 텍스트(HTML·XML·JSON·txt) 안에서 공개 종료 주소를 찾는다. /tags/track-record/ 같은 다른 경로의 일부는 제외. */
export const RETIRED_REF_RE = /(?<![\w.\/-])(?:https?:\/\/blog\.felpra\.ai)?\/(?:en\/|og\/|data\/)?track[-_]record(?![\w-])/;

// ── rehype: 다른 글 본문의 공개 종료 링크 정리 ───────────────────────────────────────
// 게시기가 시황·매매일지·스포트라이트 끝에 붙이는 '연결된 기록 / Related' 목록:
//   **연결된 기록**
//   - 누적 트랙레코드: [/track-record/all-time/](/track-record/all-time/)
// 링크가 전부 공개 종료 주소인 항목은 뺀다. 목록이 비면 목록과 바로 앞 굵은 글씨 제목 줄도 뺀다.
// 그 밖의 자리(문장 속 링크)는 링크만 풀고 글자는 남긴다. 마크다운 원문은 건드리지 않는다.
const isEl = (n, tag) => n && n.type === 'element' && (tag === undefined || n.tagName === tag);
const isList = (n) => isEl(n, 'ul') || isEl(n, 'ol');
const isBlank = (n) => n && n.type === 'text' && !n.value.trim();

function linksIn(n, out = []) {
  if (isEl(n, 'a')) out.push(n);
  for (const c of n.children ?? []) linksIn(c, out);
  return out;
}

function onlyRetiredLinks(li) {
  const links = linksIn(li);
  return links.length > 0 && links.every((a) => isRetiredHref(a.properties?.href));
}

function isLabelParagraph(n) {
  if (!isEl(n, 'p')) return false;
  const kids = n.children.filter((c) => !isBlank(c));
  return kids.length === 1 && isEl(kids[0], 'strong');
}

const RAW_A = /<a\b[^>]*?\bhref\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi;

function prune(node) {
  if (!Array.isArray(node.children)) return;
  const out = [];
  for (const child of node.children) {
    if (isList(child)) {
      const items = child.children.filter((c) => isEl(c, 'li'));
      const kept = child.children.filter((c) => !(isEl(c, 'li') && onlyRetiredLinks(c)));
      if (items.length > 0 && !kept.some((c) => isEl(c, 'li'))) {
        let k = out.length - 1;
        while (k >= 0 && isBlank(out[k])) k--;
        if (k >= 0 && isLabelParagraph(out[k])) out.splice(k);
        continue;
      }
      child.children = kept;
    }
    if (isEl(child, 'a') && isRetiredHref(child.properties?.href)) {
      const inner = { type: 'root', children: child.children ?? [] };
      prune(inner);
      out.push(...inner.children);
      continue;
    }
    if (child.type === 'raw' && typeof child.value === 'string') {
      child.value = child.value.replace(RAW_A, (m, _q, href, text) => (isRetiredHref(href) ? text : m));
    }
    prune(child);
    out.push(child);
  }
  node.children = out;
}

export function rehypeRetiredLinks() {
  return (tree) => { prune(tree); };
}

// ── 사이트맵 필터 ─────────────────────────────────────────────────────────────────────
export function sitemapAllows(pageUrl) {
  return !isRetiredHref(pageUrl);
}

// ── 빌드 뒤 가드 ──────────────────────────────────────────────────────────────────────
// 라우트가 되살아나거나(브랜치 병합 등) public/og/track-record 에 새 이미지가 들어와도 dist 에서 지운다.
// 지운 뒤에도 공개 종료 경로가 남으면 빌드를 멈춘다(노출보다 발행 중단이 낫다).
// 다른 파일이 아직 그 주소를 가리키면 404 링크일 뿐 노출은 아니므로 경고만 남긴다(매일 자동 게시는 계속).
function* walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const TEXT_EXT = /\.(?:html|xml|json|txt|js|css|webmanifest)$/i;

export function publicScopeGuard() {
  return {
    name: 'felpra-public-scope',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        for (const rel of RETIRED_DIRS) {
          const p = path.join(root, rel);
          if (!fs.existsSync(p)) continue;
          const n = [...walk(p)].length;
          fs.rmSync(p, { recursive: true, force: true });
          logger.info(`공개 종료 경로 제거: /${rel}/ (${n} files)`);
        }
        const files = [];
        const refs = [];
        for (const f of walk(root)) {
          const rel = '/' + path.relative(root, f).split(path.sep).join('/');
          if (isRetiredFile(rel)) {
            fs.rmSync(f, { force: true });
            files.push(rel);
            continue;
          }
          if (TEXT_EXT.test(f) && RETIRED_REF_RE.test(fs.readFileSync(f, 'utf8'))) refs.push(rel);
        }
        if (files.length) logger.warn(`[public-scope] 공개 종료 데이터 파일 ${files.length}개 제거: ${files.slice(0, 10).join(', ')}`);
        const left = RETIRED_DIRS.filter((rel) => fs.existsSync(path.join(root, rel))).concat(files.filter((rel) => fs.existsSync(path.join(root, rel))));
        if (left.length) {
          throw new Error(`[public-scope] 공개 종료 경로가 dist 에 남아 있다: ${left.slice(0, 10).join(', ')}`);
        }
        if (refs.length) {
          logger.warn(`[public-scope] ${refs.length}개 파일이 공개 종료 주소를 아직 가리킨다(404 링크): ${refs.slice(0, 10).join(', ')}`);
        } else {
          logger.info('[public-scope] 공개 종료 경로·링크 없음');
        }
      },
    },
  };
}
