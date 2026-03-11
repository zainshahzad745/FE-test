/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a5fb4",
        "primary-dark": "#144a8a",
        "text-main": "#1e1e1e",
        "text-secondary": "#6b7280",
        "text-muted": "#9ca3af",
        "border-light": "#e5e7eb",
        "bg-light": "#f9fafb",
        "badge-bg": "#f3f4f6",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
