import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Blueprint paper system. Values live in globals.css as CSS variables.
        paper: { DEFAULT: 'var(--paper)', deep: 'var(--paper-deep)' },
        surface: 'var(--surface)',
        ink: { DEFAULT: 'var(--ink)', soft: 'var(--ink-soft)', faint: 'var(--ink-faint)' },
        hair: 'var(--hair)',
        blue: { DEFAULT: 'var(--blue)', deep: 'var(--blue-deep)', tint: 'var(--blue-tint)' },
        marker: 'var(--marker)',
        go: { DEFAULT: 'var(--go)', tint: 'var(--go-tint)' },
        stop: { DEFAULT: 'var(--stop)', tint: 'var(--stop-tint)' },
        code: { DEFAULT: 'var(--code-bg)', text: 'var(--code-text)', muted: 'var(--code-muted)', accent: 'var(--code-accent)' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'hard-sm': '2px 2px 0 0 var(--ink)',
        hard: '4px 4px 0 0 var(--ink)',
        'hard-lg': '7px 7px 0 0 var(--ink)',
        'hard-blue': '4px 4px 0 0 var(--blue)',
        none: 'none',
      },
      borderWidth: { 3: '3px' },
      keyframes: {
        'step-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
      },
      animation: {
        'step-in': 'step-in 260ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
        blink: 'blink 1s steps(1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
