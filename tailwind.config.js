/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#090d0b',
        panel: 'rgba(18, 24, 20, 0.94)',
        accent: {
          50: '#f7fee7',
          100: '#ecfccb',
          200: '#d9f99d',
          300: '#bef264',
          400: '#a3e635',
          500: '#84cc16',
          600: '#65a30d',
          700: '#4d7c0f',
          800: '#3f6212',
          900: '#365314',
          950: '#1a2e05',
        },
        coral: {
          50: '#fff1ed',
          100: '#ffe4dd',
          200: '#ffc5b7',
          300: '#ffa18a',
          400: '#ff805e',
          500: '#f05b3f',
          600: '#d8462d',
          700: '#b63825',
          800: '#7b291f',
          900: '#4b1f1b',
        },
      },
      boxShadow: {
        glow: '0 0 48px rgba(190, 242, 100, 0.18)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at 20% 10%, rgba(190,242,100,.16), transparent 28%), radial-gradient(circle at 82% 4%, rgba(255,128,94,.12), transparent 28%), linear-gradient(135deg, #090d0b 0%, #111713 48%, #101412 100%)',
      },
    },
  },
  plugins: [],
};
