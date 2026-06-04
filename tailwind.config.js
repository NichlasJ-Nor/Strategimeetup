/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1a2a2a",
          2: "#3d5555",
          3: "#6b8888",
        },
        mint: "#F0FFFF",
        teal: {
          DEFAULT: "#293D3D",
          deep: "#182525",
        },
        green: {
          DEFAULT: "#52EBB0",
          deep: "#0F6E56",
          pale: "#d6f6ea",
        },
        pale: "#eef5f4",
      },
      fontFamily: {
        serif: ["DM Serif Display", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(41,61,61,0.05), 0 1px 2px rgba(41,61,61,0.04)",
        md: "0 4px 12px rgba(41,61,61,0.06), 0 12px 32px rgba(41,61,61,0.07)",
        lg: "0 12px 48px rgba(41,61,61,0.13)",
      },
    },
  },
  plugins: [],
}
