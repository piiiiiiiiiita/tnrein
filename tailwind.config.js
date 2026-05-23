/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#0c112b",
        "surface-dim": "#0c112b",
        "surface-bright": "#333753",
        "surface-container-lowest": "#070c26",
        "surface-container-low": "#151a34",
        "surface-container": "#191e38",
        "surface-container-high": "#232843",
        "surface-container-highest": "#2e334f",
        "surface-variant": "#2e334f",
        "on-surface": "#dee0ff",
        "on-surface-variant": "#c6c5d0",
        background: "rgb(var(--color-background) / <alpha-value>)",
        primary: "#bbc3fd",
        "primary-container": "#111a4a",
        "on-primary": "#242c5d",
        "on-primary-container": "#7b83b9",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        "secondary-container": "rgb(var(--color-secondary-container) / <alpha-value>)",
        "secondary-fixed": "#ffe088",
        "secondary-fixed-dim": "#e9c349",
        "on-secondary": "rgb(var(--color-on-secondary) / <alpha-value>)",
        "on-secondary-container": "#342800",
        "on-secondary-fixed": "#241a00",
        "on-secondary-fixed-variant": "#574500",
        tertiary: "#bac3ff",
        "tertiary-container": "#0c1852",
        "on-tertiary": "#212b64",
        "on-tertiary-container": "#7882c1",
        "tertiary-fixed": "#dee0ff",
        "tertiary-fixed-dim": "#bac3ff",
        "on-tertiary-fixed": "#08144f",
        "on-tertiary-fixed-variant": "#38427c",
        outline: "#90909a",
        "outline-variant": "#46464f",
        error: "#ffb4ab",
        "error-container": "#93000a",
        "on-error": "#690005",
        "on-error-container": "#ffdad6",
        "inverse-surface": "#dee0ff",
        "inverse-on-surface": "#2a2f4a",
        "inverse-primary": "#535b8e",
        "surface-tint": "#bbc3fd",
        "primary-fixed": "#dee0ff",
        "primary-fixed-dim": "#bbc3fd",
        "on-primary-fixed": "#0d1647",
        "on-primary-fixed-variant": "#3b4375",
      },
      maxWidth: {
        "container-max": "1280px",
      },
      spacing: {
        gutter: "1.5rem",
      },
      fontFamily: {
        body: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
        label: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "label-sm": [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "600",
            letterSpacing: "0.1em",
          },
        ],
        "body-md": [
          "16px",
          {
            lineHeight: "24px",
            fontWeight: "400",
          },
        ],
        "body-lg": [
          "18px",
          {
            lineHeight: "28px",
            fontWeight: "400",
          },
        ],
        "headline-sm": [
          "24px",
          {
            lineHeight: "32px",
            fontWeight: "600",
          },
        ],
        "headline-md": [
          "32px",
          {
            lineHeight: "40px",
            fontWeight: "600",
          },
        ],
        "headline-lg": [
          "48px",
          {
            lineHeight: "56px",
            fontWeight: "600",
          },
        ],
        "headline-lg-mobile": [
          "32px",
          {
            lineHeight: "40px",
            fontWeight: "600",
          },
        ],
        "display-lg": [
          "64px",
          {
            lineHeight: "72px",
            fontWeight: "700",
          },
        ],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(233, 195, 73, 0.14), 0 24px 64px rgba(7, 12, 38, 0.35)",
      },
      keyframes: {
        reveal: {
          "0%": {
            opacity: "0",
            transform: "translateY(18px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        reveal: "reveal 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
