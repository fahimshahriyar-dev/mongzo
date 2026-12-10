import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mongzo: {
          green: "#00ED64",
          greenDark: "#00B84E",
          dark: "#001E2B",
          mist: "#F9FBF9",
        },
        blue: {
          50: "#E6F7FF",
          100: "#CDF0FF",
          200: "#99E1FF",
          300: "#66D2FF",
          400: "#33BFFF",
          500: "#00A6FB",
          600: "#00A6FB",
          700: "#0090DB",
          800: "#0077B6",
          900: "#005F92",
          950: "#003A5C",
        },
        sky: {
          50: "#E6F7FF",
          100: "#CDF0FF",
          200: "#99E1FF",
          300: "#66D2FF",
          400: "#33BFFF",
          500: "#00A6FB",
          600: "#00A6FB",
          700: "#0090DB",
          800: "#0077B6",
          900: "#005F92",
          950: "#003A5C",
        },
      },
      fontFamily: {
        Poppins: ["var(--font-Poppins)"],
        archivo: ["var(--font-archivo)", "sans-serif"],
        orbitron: ["var(--font-orbitron)", "sans-serif"],
        "monte-carlo": ["var(--font-monte-carlo)", "cursive"],
      },
      screens: {
        "800px": "800px",
        "400px": "400px",
      },
    },
  },
  plugins: [],
} satisfies Config;
