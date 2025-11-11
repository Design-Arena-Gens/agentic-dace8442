import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        night: {
          900: "#0b1220",
          800: "#11192b",
          700: "#1b263b"
        },
        ember: {
          500: "#ff7a45",
          600: "#f7662c"
        }
      },
      boxShadow: {
        depth: "0 20px 45px -20px rgba(15, 23, 42, 0.65)"
      }
    }
  },
  plugins: [],
};

export default config;
