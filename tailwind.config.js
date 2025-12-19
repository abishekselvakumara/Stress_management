/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        dotFlash: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        slideUp: "slideUp 0.3s ease-out",
        dotFlash: "dotFlash 1.2s infinite",
      },
      colors: {
        discordDark: "#2f3136",
        discordDarker: "#202225",
        discordLight: "#36393f",
        discordBlurple: "#5865F2",
        discordBlurpleDark: "#4752C4",
      },
    },
  },
  plugins: [], // ✅ temporarily remove scrollbar plugin
};
