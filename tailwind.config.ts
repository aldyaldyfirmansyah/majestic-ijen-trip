import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: "#3b82f6",
          light: "#e8c84a",
          dark: "#2563eb",
          muted: "#b8960c",
        },
        dark: {
          DEFAULT: "#07090d",
          surface: "#0f1218",
          card: "#131720",
          border: "#1a1f2e",
          hover: "#1e2436",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        "blue-gradient": "linear-gradient(135deg, #3b82f6, #2563eb)",
        "blue-gradient-h": "linear-gradient(90deg, #3b82f6, #f0d060, #2563eb)",
        "dark-gradient": "linear-gradient(180deg, #07090d 0%, #0f1218 100%)",
      },
      animation: {
        "ken-burns": "kenBurns 20s ease-in-out infinite alternate",
        "pulse-blue": "pulseGold 2s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "float": "float 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        kenBurns: {
          "0%": { transform: "scale(1) translate(0, 0)" },
          "100%": { transform: "scale(1.12) translate(-2%, -1%)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 175, 55, 0.4)" },
          "50%": { boxShadow: "0 0 0 16px rgba(212, 175, 55, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      boxShadow: {
        blue: "0 0 20px rgba(212, 175, 55, 0.3)",
        "blue-lg": "0 0 40px rgba(212, 175, 55, 0.4)",
        card: "0 4px 24px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
