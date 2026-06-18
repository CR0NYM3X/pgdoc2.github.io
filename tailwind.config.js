/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#121212',
        surface: '#1E1E1E',
        surface2: '#262626',
        border: '#3C4043',
        primary: '#8AB4F8',
        success: '#81C995',
        danger: '#F28B82',
        muted: '#9AA0A6',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      borderRadius: {
        card: '8px',
      },
    },
  },
  plugins: [],
}
