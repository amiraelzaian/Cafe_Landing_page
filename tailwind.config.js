// tailwind.config.js
module.exports = {
  content: ["./index.html", "./*.html", "./*.js"],
  theme: {
    extend: {
      fontFamily: {
        playwrite: ['"Playwrite Australia QLD"', "serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
