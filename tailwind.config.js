/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne", "sans-serif"],
        sans: ["DM Sans", "sans-serif"],
      },

      colors: {
        brand: {
          DEFAULT: "#3b3dbf",
          dark: "#2b2da0",
          light: "#eeeeff",
        },
        surface: "#f5f5fb",
      },

      keyframes: {
        heroFloat: {
          "0%, 100%": {
            transform: "translateY(0px) rotate(0deg)",
          },
          "25%": {
            transform: "translateY(-8px) rotate(-3deg)",
          },
          "75%": {
            transform: "translateY(-8px) rotate(3deg)",
          },
        },
      },

      animation: {
        heroFloat: "heroFloat 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

