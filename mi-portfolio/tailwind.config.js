export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Special Gothic Expanded One", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        body: ["Oswald", "system-ui", "sans-serif"], // texto normal
      },
    },
  },
  plugins: [],
};
