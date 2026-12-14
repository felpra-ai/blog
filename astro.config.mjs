// @ts-check
import { defineConfig } from 'astro/config';
import { rehypeJournalTrades } from "./src/lib/rehypeJournalTrades.mjs";
import sitemap from '@astrojs/sitemap';
import { publicScopeGuard, rehypeRetiredLinks, sitemapAllows } from './src/lib/publicScope.mjs';

// blog.felpra.ai — static, AI-discoverable content site.
// site URL is REQUIRED for correct sitemap + canonical URLs.
// 공개 범위(2026-12-14 트랙레코드 공개 종료)는 src/lib/publicScope.mjs — 본문 링크(rehype)·사이트맵·빌드 뒤 가드.
export default defineConfig({
  site: 'https://blog.felpra.ai',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeRetiredLinks, rehypeJournalTrades],
  },
  integrations: [
    sitemap({ filter: sitemapAllows }),
    publicScopeGuard(),
  ],
});
