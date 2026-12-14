import type { Config } from "tailwindcss";

// Paleta MAC Climatização (2026):
//   azul-marinho #0B192C · azul principal #0759C7 · azul gelo #00BCEB
//   cinza claro #F1F5F9 · branco · verde só para WhatsApp.
// Os nomes "mac-navy" e "mac-sky" foram mantidos para não quebrar as
// classes já usadas no painel e nas seções; só os tons foram trocados.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "mac-navy": {
          DEFAULT: "#0B192C",
          50: "#EEF2F7",
          100: "#D9E1EC",
          200: "#B3C1D4",
          300: "#8296B0",
          400: "#566C8A",
          500: "#3A506E",
          600: "#273B57",
          700: "#182A42",
          800: "#0B192C",
          900: "#07111F",
        },
        "mac-sky": {
          DEFAULT: "#0759C7",
          50: "#EBF3FF",
          100: "#D3E5FD",
          200: "#A8CBFA",
          300: "#6FA8F2",
          400: "#2F7FE0",
          500: "#0759C7",
          600: "#064BA8",
          700: "#053D89",
          800: "#042F6A",
        },
        frost: {
          DEFAULT: "#00BCEB",
          50: "#E6F9FE",
          100: "#C2F0FC",
          300: "#5AD6F5",
          500: "#00BCEB",
          600: "#0098BF",
        },
        ice: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
        },
        // Verde só para WhatsApp. 600/700 escurecidos para contraste AA com texto branco.
        whatsapp: {
          DEFAULT: "#25D366",
          600: "#15803D",
          700: "#166534",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,25,44,0.04), 0 8px 24px -12px rgba(11,25,44,0.12)",
        lift: "0 2px 4px rgba(11,25,44,0.04), 0 18px 40px -18px rgba(11,25,44,0.25)",
      },
      backgroundImage: {
        "airflow-gradient": "linear-gradient(135deg, #0B192C 0%, #0D2645 55%, #0759C7 140%)",
        "ice-gradient": "linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
