
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import mdx from "@astrojs/mdx";
import m2dx from "astro-m2dx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { katexMacros } from "./src/config/katex-macros.js";

// Keep math parsing first so MDX/MD gets math nodes before m2dx runs.
const sharedRemark = [remarkMath, [m2dx, {}]];
const sharedRehype = [[rehypeKatex, { macros: katexMacros, throwOnError: false }]];

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(),
    mdx({
      // Apply the same math/M2DX pipeline to MDX content.
      remarkPlugins: sharedRemark,
      rehypePlugins: sharedRehype,
    }),
  ],
  markdown: {
    remarkPlugins: sharedRemark,
    rehypePlugins: sharedRehype,
    extendDefaultPlugins: true,
  },
});
