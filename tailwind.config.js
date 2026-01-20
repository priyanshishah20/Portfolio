/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F59E0B",
        // charcoal: "#111827",
        charcoal: "#121212",
        "slate-custom": "#64748b",
        "bg-light": "#FAFAFA",
        "card-bg": "#1E1E1E",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
