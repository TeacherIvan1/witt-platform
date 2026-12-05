import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        witt: {
          graphite: '#343A46',
          acid: '#B7F000',
          offwhite: '#F5F6FA',
          white: '#FFFFFF',
          black: '#111318',
          line: '#DCE0E7',
          muted: '#69707E',
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 18px 42px rgba(17, 19, 24, 0.08)',
        'editorial-dark': '0 22px 50px rgba(17, 19, 24, 0.28)',
        ink: '4px 4px 0px #111318',
        'ink-lg': '7px 7px 0px #111318',
      },
    },
  },
  plugins: [],
} satisfies Config;
