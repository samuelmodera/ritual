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
        // Design System Tokens de Figma
        primary: "#945138", // Primary color (terracotta)
        dark: "#131f19", // Dark overlay
        "dark-text": "#393434", // Dark text color (navbar)
        light: "#F8F6F1", // Light (fondo principal del sitio)
        "light-70": "rgba(248, 246, 241, 0.7)", // Light variable 70% opacity
        sand: "#EDE7DE", // Sand (fondo secciones alternas)
      },
      fontFamily: {
        "cormorant": ['var(--font-cormorant-garamond)', 'serif'],
        "dm-sans": ['var(--font-dm-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;

