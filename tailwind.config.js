/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        caribbean: '#123C46',
        midnight: '#14232B',
        sand: '#E8DDC9',
        ivory: '#F7F5F0',
        champagne: '#C3A477',
        'soft-gray': '#92999D',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
