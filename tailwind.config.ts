import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F6F0E4",
        parchment: "#EDE3D2",
        espresso: "#211713",
        cocoa: "#50372D",
        gold: "#C8A15A",
        sage: "#7A8069",
      },
      fontFamily: {
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        sans: ["Avenir Next", "Segoe UI", "Helvetica Neue", "sans-serif"],
      },
      boxShadow: { soft: "0 24px 60px rgba(33, 23, 19, 0.10)" },
    },
  },
  plugins: [],
};

export default config;
