import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const resourceSchema = z.object({
  label: z.string(),
  url: z.string(),
  description: z.string().optional(),
  kind: z.string().optional(),
});

const tutorialSectionSchema = z.object({
  title: z.string().optional(),
  text: z.string().optional(),
  items: z.array(z.string()).optional().default([]),
});

const videoSchema = z.object({
  title: z.string().optional(),
  url: z.string().optional(),
  embed: z.string().optional(),
  description: z.string().optional(),
  alternateTitle: z.string().optional(),
  alternateUrl: z.string().optional(),
  alternateDescription: z.string().optional(),
});

const blogs = defineCollection({
  loader: glob({pattern: '**/*.{md,mdx}', base: './src/data/markdown/blogs'}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
  })
});

const notes = defineCollection({
  loader: glob({pattern: "**/*.{md,mdx}", base: "./src/data/markdown/notes"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
    released: z.array(z.string()).optional(),
  })
});

const projects = defineCollection({
  loader: glob({pattern: "**/*.{md,mdx}", base: "./src/data/markdown/projects"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
    released: z.array(z.string()).optional(),
    kind: z.enum(["overview", "lesson", "supplement"]).optional().default("overview"),
    tutorial: z.string().optional(),
    lesson: z.union([z.number(), z.string()]).optional(),
    courseCode: z.string().optional(),
    term: z.string().optional(),
    meetingPattern: z.string().optional(),
    overview: tutorialSectionSchema.optional(),
    rhythm: tutorialSectionSchema.optional(),
    themes: tutorialSectionSchema.optional(),
    prerequisites: tutorialSectionSchema.optional(),
    notes: tutorialSectionSchema.optional(),
    video: videoSchema.optional(),
    resources: z.array(resourceSchema).optional().default([]),
  })
});
export const collections = {blogs, notes, projects}
