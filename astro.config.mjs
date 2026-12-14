import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { remarkAlert } from 'remark-github-blockquote-alert';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';
import { remarkLuogu, rehypeTableMerge, codeMeta } from './src/plugins/markdown.mjs';

// GitHub Pages: set SITE_URL and BASE_PATH in GitHub Actions repository variables.
// For a project site, BASE_PATH is "/repository-name"; for username.github.io it is ".".
const base = process.env.BASE_PATH || '/';
export default defineConfig({
  site: process.env.SITE_URL || 'https://YOUR_GITHUB_NAME.github.io',
  base,
  integrations: [tailwind()],
  markdown: {
    remarkPlugins: [remarkMath, remarkDirective, remarkLuogu, remarkAlert],
    rehypePlugins: [rehypeTableMerge, rehypeKatex],
    // 数学公式和 Mermaid 不做代码高亮
    syntaxHighlight: { type: 'shiki', excludeLangs: ['math', 'mermaid'] },
    shikiConfig: { theme: 'github-dark', wrap: true, transformers: [codeMeta] },
    // 不自动替换引号和破折号，与洛谷、VS Code 一致
    smartypants: false,
  },
  build: { assets: '_astro' }
});
