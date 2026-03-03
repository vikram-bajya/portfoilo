/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{json}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5',
        accent: '#06b6d4',
      }
    }
  },
  plugins: []
}
