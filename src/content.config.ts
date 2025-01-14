import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blogs = defineCollection({
  loader: glob({pattern: '**/*.md', base: './src/data/markdown/blogs'}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    tags: z.array(z.string()),
  })
});

const notes = defineCollection({
  loader: glob({pattern: "**/*.md", base: "./src/data/markdown/notes"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    tags: z.array(z.string()),
  })
});

const projects = defineCollection({
  loader: glob({pattern: "**/*.md", base: "./src/data/markdown/projects"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    tags: z.array(z.string()),
  })
});
export const collections = {blogs, notes, projects}