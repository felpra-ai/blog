// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { splitSitemap } from './src/lib/splitSitemap.mjs';
import { publicScopeGuard, rehypeRetiredLinks, sitemapAllows } from './src/lib/publicScope.mjs';

// blog.felpra.ai — static, AI-discoverable content site.
// site URL is REQUIRED for correct sitemap + canonical URLs.
// 공개하지 않는 주소는 src/lib/publicScope.mjs 한 곳에서 막는다 — 본문 링크(rehype)·사이트맵·빌드 뒤 가드.
export default defineConfig({
  site: 'https://blog.felpra.ai',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeRetiredLinks],
  },
  integrations: [
    sitemap({ filter: sitemapAllows }),
    splitSitemap(),
    publicScopeGuard(),
  ],
});
