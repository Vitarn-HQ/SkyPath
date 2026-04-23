/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glass: {
          100: 'rgba(255, 255, 255, 0.1)',
          200: 'rgba(255, 255, 255, 0.2)',
          300: 'rgba(255, 255, 255, 0.3)',
        },
        aero: {
          orange: '#f97316',
      amber: '#f59e0b',
      yellow: '#eab308',
      sky: '#0ea5e9',
    }
      }
    },
  },
  plugins: [],
}
