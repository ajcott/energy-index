/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#050505',
        ink: '#ffffff',
        charcoal: '#111111',
        muted: '#b8b2a6',
        line: '#d8d1c2',
        gold: '#a68446',
        wheat: '#f3ede0',
      },
      fontFamily: {
        serif: ['Montserrat', 'Arial', 'Helvetica', 'sans-serif'],
        sans: ['Montserrat', 'Arial', 'Helvetica', 'sans-serif'],
      },
      boxShadow: {
        hairline: '0 1px 0 rgba(17, 17, 17, 0.08)',
      },
    },
  },
  plugins: [],
}
