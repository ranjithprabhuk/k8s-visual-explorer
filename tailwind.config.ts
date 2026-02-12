import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        k8s: {
          blue: '#326CE5',
          'light-blue': '#7AB6F5',
        },
        harbor: {
          bg: '#0F172A',
          surface: '#1E293B',
          text: '#F8FAFC',
          muted: '#94A3B8',
          border: '#334155',
        },
        chapter: {
          1: '#3B82F6',
          2: '#8B5CF6',
          3: '#F59E0B',
          4: '#10B981',
          5: '#EC4899',
          6: '#F97316',
          7: '#EF4444',
          8: '#06B6D4',
          9: '#84CC16',
          10: '#A855F7',
          11: '#6366F1',
          12: '#14B8A6',
          13: '#D946EF',
        },
        state: {
          running: '#10B981',
          pending: '#F59E0B',
          failed: '#EF4444',
          succeeded: '#3B82F6',
          terminating: '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
