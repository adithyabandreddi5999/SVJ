/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#c59d5f',
        darkgold: '#a67c2a'
      },
      fontFamily: {
        elegant: ['Georgia', 'serif']
      }
    },
  },
  plugins: [],
}
