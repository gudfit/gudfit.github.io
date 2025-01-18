import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */

export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 60s linear infinite",
      },
      fontFamily: {
        mono: ["JetBrains Mono Variable", ...defaultTheme.fontFamily.mono],
      },
    },
    colors: {
      white: "#ffffff",
      blogs: "#FF5457",
      notes: "#7F5BF2",
      projects: "#3CFF93",
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
