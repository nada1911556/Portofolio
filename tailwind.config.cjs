/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    
      colors: {
        primary: "#050816", // اللون الكحلي الغامق
      },
    },
  },
  plugins: [],
}