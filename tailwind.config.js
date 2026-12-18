import plugin from 'tailwindcss/plugin'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#080611",
          surface: "#0F0B1A",
          primary: "#7C3AED",
          secondary: "#C084FC",
          light: "#F8FAFC",
        },
      },
    },
  },
  plugins: [
    // Phones in any orientation
    plugin(({ addVariant }) => addVariant('compact', '@media (max-width: 767px), (max-height: 499px)')),
  ],
}
