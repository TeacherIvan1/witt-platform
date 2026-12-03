import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        witt: {
          chalk: '#F6F4EE',
          putty: '#EAE6DC',
          ink: '#141413',
          cobalt: '#1A4BFF',
          cobaltDeep: '#1238C9',
          lime: '#C8F53B',
          slate: '#4B4A45',
          hairline: '#D4CFC3',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        ink: '4px 4px 0px #141413',
        'ink-lg': '7px 7px 0px #141413',
        'card-ink': '4px 4px 0px #141413',
      },
    },
  },
  plugins: [],
} satisfies Config;
