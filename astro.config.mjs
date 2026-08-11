
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import mdx from "@astrojs/mdx";
import m2dx from "astro-m2dx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { katexMacros } from "./src/config/katex-macros.js";
import { remarkTheoremNumbers } from "./src/plugins/remark-theorem-numbers.mjs";
import { rehypeChapterHeadingIds } from "./src/plugins/rehype-chapter-heading-ids.mjs";

// Keep math parsing first so MDX/MD gets math nodes before m2dx runs. Theorem
// numbering goes last: it needs the finished tree, and it must see the blocks in
// document order, which is the one thing rendering cannot promise.
const sharedRemark = [remarkMath, [m2dx, {}], remarkTheoremNumbers];
// Heading ids are namespaced by chapter, so the whole-course book can carry
// every lesson on one page without two sections claiming the same anchor.
const sharedRehype = [
  [rehypeKatex, { macros: katexMacros, throwOnError: false }],
  rehypeChapterHeadingIds,
];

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
