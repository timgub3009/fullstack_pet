import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        board: "#2f7d32",
      },
    },
  },
  plugins: [],
};

export default config;
