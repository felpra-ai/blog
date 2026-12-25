// 사이트맵 나누기 — @astrojs/sitemap 이 만든 한 파일을 브리핑·점검 기록·아카이브와 나머지로 나눈다.
// 검색엔진에 낸 주소(/sitemap-index.xml)와 나머지 파일 이름(sitemap-0.xml)은 그대로다.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const GROUPS = [
  ['briefing', /^\/(en\/)?briefing\//],
  ['checks', /^\/(en\/)?checks\//],
  ['archive', /^\/(en\/)?(archive|market|spotlight|\d+)\//],
];
export const groupOf = (pathname) => GROUPS.find(([, re]) => re.test(pathname))?.[0] ?? '0';

export function splitSitemap() {
  return {
    name: 'felpra-split-sitemap',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const at = (n) => fileURLToPath(new URL(`sitemap-${n}.xml`, dir));
        if (fs.existsSync(at('1'))) throw new Error('[sitemap] 파일이 둘 이상으로 나뉘었다 — 나누기 규칙을 고쳐야 한다');
        const xml = fs.readFileSync(at('0'), 'utf8');
        const urls = xml.match(/<url>.*?<\/url>/gs) ?? [];
        const head = xml.slice(0, xml.indexOf('<url>'));
        const out = new Map();                               // 배포는 Node 20 이라 Map.groupBy 를 쓰지 않는다
        for (const u of urls) {
          const g = groupOf(new URL(u.match(/<loc>(.*?)<\/loc>/)[1]).pathname);
          out.set(g, [...(out.get(g) ?? []), u]);
        }
        const names = ['briefing', 'checks', 'archive', '0'].filter((n) => out.has(n));
        for (const n of names) fs.writeFileSync(at(n), `${head}${out.get(n).join('')}</urlset>`);
        const index = fs.readFileSync(at('index'), 'utf8');
        const one = index.match(/<sitemap>.*?<\/sitemap>/s)[0];
        fs.writeFileSync(at('index'), index.replace(one, names.map((n) => one.replace('sitemap-0.xml', `sitemap-${n}.xml`)).join('')));
        logger.info(names.map((n) => `sitemap-${n}.xml ${out.get(n).length}`).join(' · '));
      },
    },
  };
}
