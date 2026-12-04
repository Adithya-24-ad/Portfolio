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
        ink: '#080709',
        panel: 'rgba(18, 14, 17, 0.82)',
        accent: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#e11d48',
          600: '#be123c',
          700: '#9f1239',
          800: '#881337',
          900: '#4c0519',
          950: '#2a0611',
        },
        coral: {
          50: '#f8fafc',
          100: '#e2e8f0',
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#475569',
          600: '#334155',
          700: '#1e293b',
          800: '#0f172a',
          900: '#020617',
        },
      },
      boxShadow: {
        glow: '0 0 48px rgba(225, 29, 72, 0.2)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at 20% 10%, rgba(225,29,72,.14), transparent 28%), radial-gradient(circle at 82% 4%, rgba(192,192,192,.09), transparent 28%), linear-gradient(135deg, #080709 0%, #171316 48%, #100e11 100%)',
      },
    },
  },
  plugins: [],
};
