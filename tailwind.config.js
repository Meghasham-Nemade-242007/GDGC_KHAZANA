/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#090b12',
        surface: '#11151ddd',
        primary: '#d9ff58',
        textmain: '#f4f7ff',
        textmuted: '#a8afbd'
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
