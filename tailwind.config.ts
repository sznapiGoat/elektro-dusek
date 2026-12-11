import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  /* Touch screens fake :hover on tap and leave it stuck — hover only for mice */
  future: { hoverOnlyWhenSupported: true },
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        /*
         * Neutral off-white, the colour of the white walls and the white
         * distribution board in the client's photos. The earlier warm cream
         * was the stock "tasteful AI" background and clashed with the cool
         * ink and slate.
         */
        paper: '#F4F4F2',
        surface: '#FBFBFA',
        /* Navy-leaning charcoal, not pure black */
        ink: '#16191D',
        slate: '#565D66',
        /* Accent taken from the real van livery (red), warmed toward terracotta */
        brick: {
          DEFAULT: '#BE3A22',
          dark: '#992C18',
          tint: '#F5E3DE',
        },
        hairline: '#DCDCD7',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        /* Deliberate scale: tight, editorial, with a big jump at display sizes */
        'display-sm': ['clamp(2rem, 1.4rem + 2.4vw, 2.75rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'display': ['clamp(2.5rem, 1.4rem + 4.4vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(3rem, 1.5rem + 6vw, 5.75rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
      },
      spacing: {
        13: '3.25rem',
      },
      maxWidth: {
        prose: '64ch',
        shell: '78rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
