/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          light: "#FAFAFC",
          dark: "#0B0B14",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#14141F",
        },
        border: {
          light: "#E7E5F0",
          dark: "#26263A",
        },
        ink: {
          light: "#1B1730",
          dark: "#E7E6F5",
        },
        muted: {
          light: "#6B6885",
          dark: "#8B8AA3",
        },
        brand: {
          indigo: "#6366F1",
          violet: "#A855F7",
          blue: "#3B82F6",
        },
        success: "#10B981",
        danger: "#F43F5E",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(115deg, #6366F1 0%, #A855F7 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.15) 100%)",
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(139, 92, 246, 0.45)",
        card: "0 1px 2px rgba(16, 15, 35, 0.04), 0 8px 24px -12px rgba(16, 15, 35, 0.12)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        floatSlow: "floatSlow 6s ease-in-out infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
