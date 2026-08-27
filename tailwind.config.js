/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // === ДОДАЙ ЦІ ДВА БЛОКИ (keyframes та animation) ===
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite", // 30s - швидкість. Зменшиш цифру = побіжить швидше!
      },
      // ====================================================
    },
  },
  plugins: [],
};
