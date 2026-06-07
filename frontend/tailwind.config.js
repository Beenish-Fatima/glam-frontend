/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#D94F66",
        blushDark: "#B93A50",
        blushLight: "#FDECEF",
        roseSoft: "#FFF7F8",
        textDark: "#1F1F1F",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 35px rgba(217, 79, 102, 0.13)",
      },
    },
  },
  plugins: [],
};