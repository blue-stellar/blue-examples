import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        stellar: {
          50: '#f0f7ff',
          100: '#e0effe',
          500: '#0070f3',
          600: '#005bb5',
          900: '#0d1b2a',
        },
      },
    },
  },
  plugins: [],
};

export default config;
