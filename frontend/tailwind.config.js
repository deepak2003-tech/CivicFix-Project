/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        civic: {
          dark: "#0f172a",
          primary: "#2563eb",
          accent: "#16a34a"
        }
      }
    }
  },
  plugins: []
};
