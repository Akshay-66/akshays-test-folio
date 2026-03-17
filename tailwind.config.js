module.exports = {
  darkMode: "class", // Enable dark mode class strategy
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#000000",
        accent: "#00FFC2", // neon-like green-blue
      },
    },
  },
  plugins: [],

  "css.lint.unknownAtRules": "ignore",
};
