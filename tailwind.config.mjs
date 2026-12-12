/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: { extend: { colors: { accent: 'var(--accent)' }, fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','sans-serif'] } } },
  plugins: []
};
