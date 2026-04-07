/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0D3866",
        accent: "#E6B221",
        gray: "#818284",
        black: "#222020",
      },
    },
  },
  plugins: [],
}
