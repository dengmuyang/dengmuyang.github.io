import { defineConfig } from 'astro/config';
import remarkAlert from 'remark-github-blockquote-alert';
/** @type {import('tailwindcss').Config} */
export default {
  markdown: {
    remarkPlugins: [remarkAlert],
  },
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: { extend: { colors: { accent: '#2dd4bf' }, fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','sans-serif'] } } },
  plugins: []
};
