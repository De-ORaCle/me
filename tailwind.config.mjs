/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        oracle: {
          DEFAULT: '#FF9900',
          signal: '#D95D00',
          bright: '#FFB340',
          newsprint: '#EAE6DD',
          paper: '#F4F1EA',
          charcoal: '#161614',
          casing: '#1F1E1B',
          ink: '#141413',
        },
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Impact', 'sans-serif'],
        sans: ['"Bricolage Grotesque"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Fragment Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        literary: ['"Newsreader"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
