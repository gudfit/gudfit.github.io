import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */

/*
 * One accent and a grey scale, in both lights.
 *
 *   accent   navigation, links, and things the text names (definitions,
 *            theorems, propositions, lemmas, corollaries, notes)
 *   worked   work: examples, exercises, problems, solutions, a verified proof
 *   flag     the rare warning
 *   error    wrong, and nothing else
 *
 * The values live in src/styles/theme.css as `R G B` triples and flip on
 * `prefers-color-scheme`. `white` is deliberately bound to the foreground token
 * rather than to #ffffff: the markup is full of `text-white` and
 * `border-white/20`, and binding it here makes every one of them mean "the
 * foreground ink" and follow the theme.
 *
 * The section names are kept so existing markup still resolves, but they no
 * longer each carry their own hue: the rose/indigo/emerald/sky/amber/teal/
 * violet set, and the eight year colours, are folded onto the accent.
 */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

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
      transparent: "transparent",
      current: "currentColor",
      white: token("fg"),
      black: token("paper"),
      paper: token("paper"),
      raised: token("raised"),
      ink: token("ink"),
      muted: token("muted"),
      faint: token("faint"),
      accent: token("accent"),
      worked: token("worked"),
      flag: token("flag"),
      error: token("error"),
      blogs: token("accent"),
      notes: token("accent"),
      projects: token("accent"),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
