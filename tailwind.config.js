/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        spring: {
          50: '#f4fbf1',
          100: '#e5f6e0',
          200: '#cbeebe',
          300: '#a3df92',
          400: '#75c860',
          500: '#6db33f', // Official Spring Green
          600: '#428822',
          700: '#346b1c',
          800: '#2c551b',
          900: '#264819',
          950: '#10270a',
        },
        darkbg: {
          800: '#141e17',
          900: '#0d1410',
          950: '#080c0a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}
