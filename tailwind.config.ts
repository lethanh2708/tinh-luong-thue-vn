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
        cream: "#F7F1E4",
        paper: "#FFFCF6",
        ink: "#181818",
        "ink-muted": "#3F3A33",
        "cream-dark": "#EFE4CC",
        gold: "#F5C518",
        "gold-deep": "#C9A00E",
        accent: "#C0392B",
        "label-red": "#C62828",
      },
      fontFamily: {
        sans: [
          "var(--font-be-vietnam)",
          "Be Vietnam Pro",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 10px 30px rgba(24, 24, 24, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
