/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: { navy: { 950: '#070913', 900: '#0c1020', 800: '#131930', 700: '#1c2444' } }
    }
  },
  plugins: []
}
