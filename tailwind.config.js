/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        carbon: "#0a0a0b",
        charcoal: "#141416",
        smoke: "#1e1e21",
        silver: "#a8a9ad",
        chrome: "#d4d4d8",
        accent: "#c9a227",
      },
    },
  },
  plugins: [],
};
