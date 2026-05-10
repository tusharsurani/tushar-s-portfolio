import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A192F",
          50: "#E6EAF1",
          100: "#C2CCDC",
          200: "#8FA0BD",
          300: "#5C749E",
          400: "#34507F",
          500: "#1B3461",
          600: "#122549",
          700: "#0A192F",
          800: "#070F1F",
          900: "#040813",
        },
        accent: {
          DEFAULT: "#64FFDA",
          50: "#EBFFFA",
          100: "#C2FFEE",
          200: "#99FFE4",
          300: "#7AFFDC",
          400: "#64FFDA",
          500: "#3DE5BC",
          600: "#21BD96",
          700: "#168E70",
          800: "#0E5E4A",
          900: "#062F25",
        },
        ink: {
          DEFAULT: "#CCD6F6",
          dim: "#8892B0",
          dimmer: "#495670",
        },
        glow: {
          purple: "#A78BFA",
          violet: "#7C3AED",
          indigo: "#6366F1",
          pink: "#F472B6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(60% 50% at 50% 0%, rgba(100,255,218,0.18) 0%, rgba(124,58,237,0.10) 40%, transparent 80%)",
        "grid-fade":
          "linear-gradient(180deg, transparent, rgba(10,25,47,0.85) 80%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(100, 255, 218, 0.4)",
        "glow-lg": "0 0 80px -10px rgba(100, 255, 218, 0.5)",
        "glow-purple": "0 0 40px -10px rgba(167, 139, 250, 0.5)",
        "inner-glow": "inset 0 0 20px rgba(100, 255, 218, 0.1)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        "slide-in-left": "slideInLeft 0.7s ease-out forwards",
        "slide-in-right": "slideInRight 0.7s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease-in-out infinite",
        "blink": "blink 1s step-end infinite",
        "spin-slow": "spin 8s linear infinite",
        "pulse-glow": "pulseGlow 2.5s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "marquee": "marquee 25s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulseGlow: {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(100, 255, 218, 0.3)",
            opacity: "1",
          },
          "50%": {
            boxShadow: "0 0 40px rgba(100, 255, 218, 0.6)",
            opacity: "0.95",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
