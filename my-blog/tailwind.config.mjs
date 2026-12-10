/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: { extend: { colors: { accent: '#2dd4bf' }, fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','sans-serif'] } } },
  plugins: []
};
