/* eslint-disable no-undef */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          400: '#4ade80',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
        },
        tontine: {
          gold:  '#F59E0B',
          dark:  '#1E293B',
          light: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 15px -3px rgba(0,0,0,0.07)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}