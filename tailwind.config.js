/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        imdb: '#f5c518',
        background: '#0f1014',
        surface: '#1a1c22',
        surfaceLight: '#252830'
      }
    },
  },
  plugins: [],
}
