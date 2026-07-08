/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: "#800000",       // Deep maroon
        ochre: "#CC7722",        // Ochre
        teal: "#4C7A77",         // Muted teal
        rose: "#D8A7A7",         // Dusty rose
        terracotta: "#E2725B",   // Terracotta
      },
    },
  },
  plugins: [],
}
