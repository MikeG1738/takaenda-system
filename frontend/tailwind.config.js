/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,html}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
      },
      colors: {
        primary: "#16a34a",
        primaryDark: "#15803d",
        accent: "#22c55e",
        background: "#f9fafb",
        foreground: "#111827",
        muted: "#6b7280",
        border: "#e5e7eb"
      },
      borderRadius: {
        xl2: "1rem"
      },
      boxShadow: {
        soft: "0 10px 25px -5px rgba(0,0,0,0.05)"
      },
      container: {
        center: true,
        padding: "1rem"
      }
    },
  },
  plugins: [],
}