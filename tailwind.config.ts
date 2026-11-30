import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#004783", "on-primary": "#ffffff",
        "primary-container": "#005fac", "on-primary-container": "#c2d9ff",
        "primary-fixed": "#d4e3ff", "primary-fixed-dim": "#a4c9ff",
        secondary: "#006d32", "on-secondary": "#ffffff",
        "secondary-container": "#76f998", "on-secondary-container": "#007234",
        "secondary-fixed": "#79fc9b", "secondary-fixed-dim": "#5bdf81",
        tertiary: "#5d4200", "tertiary-container": "#7b5800",
        "tertiary-fixed": "#ffdea6", "tertiary-fixed-dim": "#febb1b",
        "on-tertiary-fixed": "#271900",
        error: "#ba1a1a", "error-container": "#ffdad6", "on-error-container": "#93000a",
        surface: "#f9f9ff", "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f0f3ff", "surface-container": "#e7eeff",
        "surface-container-high": "#dee8ff", "surface-container-highest": "#d8e3fb",
        "on-surface": "#111c2d", "on-surface-variant": "#414751",
        outline: "#727782", "outline-variant": "#c1c7d3",
      },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", "2xl": "1rem" },
      spacing: {
        gutter: "1.5rem", "margin-mobile": "1rem", "margin-desktop": "3rem",
        "space-lg": "1.5rem", "space-xl": "2.5rem",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        headline: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "headline-xl": ["44px", { lineHeight: "52px", letterSpacing: "-0.02em", fontWeight: "800" }],
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.015em", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-sm": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px" }],
        "body-md": ["16px", { lineHeight: "24px" }],
        "body-sm": ["14px", { lineHeight: "20px" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "600" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.02em", fontWeight: "600" }],
        "label-sm": ["11px", { lineHeight: "14px", letterSpacing: "0.04em", fontWeight: "700" }],
      },
    },
  },
  plugins: [],
};

export default config;
