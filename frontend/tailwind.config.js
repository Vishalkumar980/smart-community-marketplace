export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fbf3df",
          100: "#f3e3b4",
          300: "#e6c76e",
          400: "#ddbb51",
          500: "#d4af37",
          600: "#b3922b",
          700: "#8f7220"
        },
        accent: {
          400: "#8b7cf6",
          500: "#7c6cf5",
          600: "#6553e0"
        },
        surface: {
          DEFAULT: "#14161c",
          hover: "#1b1e26",
          border: "rgba(255,255,255,0.08)"
        },
        base: "#0a0b0f",
        ink: "#f4f5f7"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(212,175,55,0.15), 0 20px 40px -15px rgba(212,175,55,0.25)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.6)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-18px) translateX(10px)" }
        },
        floatSlower: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(16px) translateX(-14px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.5 },
          "50%": { opacity: 1 }
        }
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "float-slower": "floatSlower 11s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-glow": "pulseGlow 2.4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
