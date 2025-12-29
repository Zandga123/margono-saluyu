import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
    // Kita hapus "/src" karena folder app Anda ada di root
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        brand: {
          navy: "#0F172A",   
          gold: "#D97706",   
          cream: "#FFFAF0",  
          light: "#F8FAFC",  
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;