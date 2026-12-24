import type { Config } from 'tailwindcss';

// Colours come from CSS variables in globals.css so the dark/light toggle is one attribute flip.
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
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
      fontFamily: { sans: ["'Inter Variable'", 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};

export default config;
