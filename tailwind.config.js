/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        cloud: {
          50: '#f8fbff',
          100: '#eef5ff',
          200: '#d9e8ff',
          500: '#4285f4',
          600: '#1a73e8',
          700: '#1558b0',
        },
        signal: {
          green: '#34a853',
          yellow: '#fbbc04',
          red: '#ea4335',
        },
      },
      boxShadow: {
        card: '0 20px 60px rgba(30, 64, 175, 0.10)',
        lift: '0 26px 80px rgba(30, 64, 175, 0.16)',
      },
    },
  },
  plugins: [],
}
