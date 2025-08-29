/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans']
      },
      colors: {
        bgdark: '#0b0c10',
        carddark: '#141622',
        borderdark: '#26293a',
        textdark: '#e7e9ee',
        muteddark: '#94a3b8',
        primary: '#64d4ff',
        accent: '#7cffb7'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.12)'
      }
    }
  },
  plugins: []
}
