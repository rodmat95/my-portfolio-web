import typography from "@tailwindcss/typography";
import aspectRatio from "@tailwindcss/aspect-ratio";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        scaleUp: {
          "0%": { transform: "scale(0.8)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        scaleUp: "scaleUp 0.25s ease forwards",
      },
    },
  },
  plugins: [typography, aspectRatio, forms],
};
