import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */

export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  safelist: [
    "hover:text-y0a",
    "hover:text-y0b",
    "hover:text-y1a",
    "hover:text-y1b",
    "hover:text-y2a",
    "hover:text-y2b",
    "hover:text-y3a",
    "hover:text-y3b",
    "text-y0a",
    "text-y0b",
    "text-y1a",
    "text-y1b",
    "text-y2a",
    "text-y2b",
    "text-y3a",
    "text-y3b",
  ],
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
      // Year-based colors for notes
      "y0a": "#9F7BFF",      // Light purple
      "y0b": "#6F4BD2",      // Darker purple
      "y1a": "#FF5457",      // Red
      "y1b": "#CC4345",      // Darker red
      "y2a": "#5B8FFF",      // Blue
      "y2b": "#3A6FD9",      // Darker blue
      "y3a": "#3CFF93",      // Green
      "y3b": "#2ACC75",      // Darker green
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
