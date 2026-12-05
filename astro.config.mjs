import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkFigure from './src/remark-figure.mjs';

// 배포 시 GitHub Actions가 SITE_URL, BASE_PATH를 넣어 줍니다.
// 예) https://계정.github.io + /math-site  또는  본인 도메인 + /
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkFigure, remarkMath],
    rehypePlugins: [[rehypeKatex, { strict: false }]],
  },
});
