import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08080A',
        surface: '#0d0e12',
        amberAccent: '#F59E0B',
        amberWarm: '#FB923C',
        amberDeep: '#EA580C',
        bg: 'var(--bg)',
        glass: 'var(--glass)',
        solid: 'var(--solid)',
        nav: 'var(--nav)',
        line: 'var(--line)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        accent2: 'var(--accent2)',
        onAccent: 'var(--onAccent)',
        chip: 'var(--chip)',
      },
      boxShadow: { soft: 'var(--shadow)' },
      fontFamily: {
        sans: ["'Inter Variable'", 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
