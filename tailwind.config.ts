import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        barberBlack: "#060606",
        graphite: "#141414",
        graphiteLight: "#222222",
        signalRed: "#E30B17",
        bone: "#F6F3EE"
      },
      fontFamily: {
        display: ["Arial Black", "Arial", "sans-serif"],
        body: ["Inter", "Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        redGlow: "0 18px 48px rgba(227, 11, 23, 0.26)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.42)"
      }
    }
  },
  plugins: []
};

export default config;
