// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import { typst } from "astro-typst"; // Add this import

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(),
    typst({
      options: {
        remPx: 16,
      },
      target: () => "html",
    }),
  ],
  vite: {
    ssr: {
      external: ["@myriaddreamin/typst-ts-node-compiler"],
    },
  },
  site: "https://www.gudfit.xyz",
});
