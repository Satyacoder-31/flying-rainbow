/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EF",
        pink: { DEFAULT: "#FF8FB1", soft: "#FFE3EC" },
        sky: { DEFAULT: "#7CC8F5", soft: "#E3F4FE" },
        sunshine: { DEFAULT: "#FFD24D", soft: "#FFF4D6" },
        lavender: { DEFAULT: "#B9A4F2", soft: "#EFE9FD" },
        coral: { DEFAULT: "#FF7A6B", deep: "#C0362A", soft: "#FFE5E1" },
        mint: { DEFAULT: "#8EE0B8", soft: "#E2F8EC" },
        ink: { DEFAULT: "#2B2540", muted: "#6B6585" },
      },
      fontFamily: {
        display: ["Fredoka", "Baloo 2", "cursive"],
        body: ["Nunito", "DM Sans", "sans-serif"],
      },
      borderRadius: {
        card: "24px",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(43, 37, 64, 0.12)",
        lift: "0 18px 44px -14px rgba(43, 37, 64, 0.2)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floatySlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
        /* Attention nudge: a quick wiggle every ~2s loop */
        shakeNudge: {
          "0%, 6%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "1.5%": { transform: "translateY(-3px) rotate(-6deg)" },
          "3%": { transform: "translateY(0) rotate(6deg)" },
          "4.5%": { transform: "translateY(-2px) rotate(-5deg)" },
          "5.5%": { transform: "translateY(0) rotate(3deg)" },
        },
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
        floatySlow: "floatySlow 8s ease-in-out infinite",
        shakeNudge: "shakeNudge 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
