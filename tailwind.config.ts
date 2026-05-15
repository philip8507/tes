import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071013",
        copper: "#d99c5a",
        pine: "#0f2f2c"
      },
      boxShadow: {
        glow: "0 0 80px rgba(217, 156, 90, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
