import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { remarkAlert } from 'remark-github-blockquote-alert';

// GitHub Pages: set SITE_URL and BASE_PATH in GitHub Actions repository variables.
// For a project site, BASE_PATH is "/repository-name"; for username.github.io it is ".".
const base = process.env.BASE_PATH || '/';
export default defineConfig({
  site: process.env.SITE_URL || 'https://YOUR_GITHUB_NAME.github.io',
  base,
  integrations: [tailwind()],
  markdown: { remarkPlugins: [remarkAlert], shikiConfig: { theme: 'github-dark', wrap: true } },
  build: { assets: '_astro' }
});
