import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#060912",
        panel: "rgba(11, 17, 32, 0.82)",
        line: "rgba(255, 255, 255, 0.10)",
        indianOrange: "#ff7a18",
        indianBlue: "#174ea6"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 90px rgba(0,0,0,0.45)"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top, rgba(255,122,24,0.18), transparent 38%), radial-gradient(circle at 80% 0%, rgba(23,78,166,0.24), transparent 30%), linear-gradient(180deg, #070b14 0%, #05070d 100%)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Satoshi", "General Sans", "system-ui", "sans-serif"]
      }
    }
  }
};

export default config;