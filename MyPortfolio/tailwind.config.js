export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#070b14",
        slateGlow: "#0f172a",
        accentA: "#06b6d4",
        accentB: "#22d3ee",
        accentC: "#3b82f6"
      },
      boxShadow: {
        glass: "0 10px 30px rgba(8, 47, 73, 0.22)"
      },
      animation: {
        "gradient-shift": "gradientShift 14s ease infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite"
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};
