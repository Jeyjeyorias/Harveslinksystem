/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f1f6f2',
          100: '#dcebe0',
          200: '#b8d6c1',
          300: '#8bb99a',
          400: '#5d9871',
          500: '#3f7a54',
          600: '#2d6142',
          700: '#264f37',
          800: '#1e3f2c',
          900: '#123320',
          950: '#0a1f13',
        },
        harvest: {
          50: '#fdf7ec',
          100: '#faecc9',
          200: '#f4d78e',
          300: '#edbd54',
          400: '#e6a72c',
          500: '#d4901c',
          600: '#b26f16',
          700: '#8e5216',
          800: '#744118',
          900: '#613618',
        },
        clay: {
          500: '#a5673f',
          700: '#6b4a2f',
        },
        paper: '#faf8f3',
        ink: '#1b1f1a',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        ticket: '0 1px 2px rgba(18,51,32,0.06), 0 4px 14px rgba(18,51,32,0.08)',
      },
      backgroundImage: {
        'perf': 'radial-gradient(circle, rgba(18,51,32,0.14) 1.5px, transparent 1.5px)',
      },
    },
  },
  plugins: [],
}
