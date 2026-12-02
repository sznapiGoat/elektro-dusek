import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  /* Touch screens fake :hover on tap and leave it stuck — hover only for mice */
  future: { hoverOnlyWhenSupported: true },
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        /* Warm paper ground — carried over from the client's existing site */
        cream: '#F6F2EA',
        surface: '#FFFDF8',
        /* Navy-leaning charcoal, not pure black */
        ink: '#16191D',
        slate: '#565D66',
        /* Accent taken from the real van livery (red), warmed toward terracotta */
        brick: {
          DEFAULT: '#BE3A22',
          dark: '#992C18',
          tint: '#F5E3DE',
        },
        /* The warm LED tone the client actually installs — glow only, never text */
        ember: '#E9A23B',
        hairline: '#E4DDD0',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        /* Deliberate scale: tight, editorial, with a big jump at display sizes */
        'label': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.14em' }],
        'display-sm': ['clamp(1.75rem, 1.2rem + 2.2vw, 2.5rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'display': ['clamp(2.25rem, 1.3rem + 4vw, 4rem)', { lineHeight: '1.06', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2.75rem, 1.4rem + 5.6vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
      },
      spacing: {
        13: '3.25rem',
      },
      maxWidth: {
        prose: '64ch',
        shell: '78rem',
      },
      keyframes: {
        'line-draw': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'line-draw': 'line-draw 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
