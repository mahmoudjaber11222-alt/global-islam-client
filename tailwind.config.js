/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0b1434",
          850: "#0a1432",
          800: "#091431",
          750: "#0b183c",
          700: "#0e1e46"
        },
        mist: {
          100: "#e6f0ff",
          200: "#cddcff"
        },
        accent: {
          400: "#6e8cff",
          500: "#556eff"
        },
        danger: {
          500: "#ffb4b4",
          700: "#561929"
        }
      },
      animation: {
        fadeIn: "fadeIn 0.5s ease forwards",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate"
      },

      keyframes: {
        fadeIn: {
          "0%": {
            opacity: 0,
            transform: "translateY(10px)"
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0)"
          }
        },

        float: {
          "0%, 100%": {
            transform: "translateY(0px)"
          },
          "50%": {
            transform: "translateY(-10px)"
          }
        },

        glow: {
          "0%": {
            boxShadow: "0 0 20px rgba(34,211,238,.2)"
          },
          "100%": {
            boxShadow: "0 0 40px rgba(34,211,238,.45)"
          }
        }
      },
      boxShadow: {
        glow: "0 12px 30px rgba(0, 0, 0, 0.35)",
        deep: "0 18px 40px rgba(6, 12, 35, 0.55)"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 10%, rgba(76,106,255,0.28), transparent 55%), radial-gradient(circle at 70% 20%, rgba(21,44,110,0.7), transparent 60%), linear-gradient(180deg, rgba(3,9,32,0.88), rgba(6,12,36,0.95))"
      },

      keyframes: {
        lightSweep: {
          "0%": { transform: "translateX(-40%)" },
          "100%": { transform: "translateX(140%)" }
        }
      },
      animation: {
        "light-sweep": "lightSweep 12s linear infinite"
      }
    },
    plugins: []
  }
};
