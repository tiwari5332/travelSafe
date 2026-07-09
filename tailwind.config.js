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
        brand: {
          dark: '#0a0f1d',
          cardDark: '#12192c',
          gold: {
            50: '#fdfce9',
            100: '#faf8c5',
            200: '#f4ee8c',
            300: '#ebde4c',
            400: '#e0c71f',
            500: '#cca813', // Spiritual Gold
            600: '#b0860d',
            700: '#8e620c',
            800: '#754f10',
            900: '#634213',
            950: '#3a2207',
          },
          accent: {
            50: '#f0fbfb',
            100: '#d8f4f5',
            200: '#b6e9eb',
            300: '#83d7dc',
            400: '#4abdc7',
            500: '#30a1ac', // Vibrant ocean/sky teal
            600: '#2a828f',
            700: '#276b77',
            800: '#265761',
            900: '#234a54',
            950: '#133038',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'gold-glow': '0 0 20px rgba(204, 168, 19, 0.2)',
        'teal-glow': '0 0 20px rgba(48, 161, 172, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
