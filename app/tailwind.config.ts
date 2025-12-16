import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // 1. Fonts (Connected to app/layout.tsx variables)
      fontFamily: {
        sans: ["var(--font-text)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "ui-serif", "Georgia", "serif"],
      },

      // 2. Brand Colors (Connected to app/globals.css variables)
      // Using 'with opacity' syntax for better glassmorphism support if you use RGB vars later
      colors: {
        saffron: "#FF671F",
        white: "#FFFFFF", 
        green: "#138808",
        chakra: "#0B5CAB",
        
        // Dark Mode UI Grays
        zinc: {
          850: "#1f1f22",
          950: "#09090b", // Our main background
        }
      },

      // 3. Custom Keyframes (Matches globals.css animations)
      keyframes: {
        "spin-slow": {
          from: { transform: "translate(-50%, -50%) rotate(0deg)" },
          to: { transform: "translate(-50%, -50%) rotate(360deg)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        }
      },

      // 4. Animation Utilities
      animation: {
        "spin-slow": "spin-slow 60s linear infinite",
        "fade-in-up": "fade-in-up 0.8s ease-out forwards",
      },

      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [typography],
};

export default config;