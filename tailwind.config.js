/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
        display: ["Sora", "Segoe UI", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d9f0ff",
          200: "#b9e4ff",
          300: "#88d4ff",
          400: "#4abaf5",
          500: "#219bdc",
          600: "#177db7",
          700: "#176593",
          800: "#1a5579",
          900: "#1c4966",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -14px rgba(15, 23, 42, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 500ms ease-out both",
      },
    },
  },
  plugins: [],
};
