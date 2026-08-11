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

const revisionSchema = z.object({
  date: z.date(),
  note: z.string(),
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

// Retired material lives in src/data/markdown/_archive, which sits outside every
// collection base. The negation keeps a per-collection _archive folder hidden too.
const contentPattern = ["**/*.{md,mdx}", "!**/_archive/**"];

const blogs = defineCollection({
  loader: glob({pattern: contentPattern, base: './src/data/markdown/blogs'}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
  })
});

const notes = defineCollection({
  loader: glob({pattern: contentPattern, base: "./src/data/markdown/notes"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
    released: z.array(z.string()).optional(),
  })
});

// The lecture-by-lecture material. Filed under courses/ and served at /courses.
const courses = defineCollection({
  loader: glob({pattern: contentPattern, base: "./src/data/markdown/courses"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    // Set `updated` when an already-published lecture post gains new material,
    // and log what was added under `revisions`.
    updated: z.date().optional(),
    revisions: z.array(revisionSchema).optional().default([]),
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

// Finance and coding work: things that get built rather than taught.
const projects = defineCollection({
  loader: glob({pattern: contentPattern, base: "./src/data/markdown/projects"}),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
    /** Where the code lives, if it is public. */
    repo: z.string().optional(),
    /** A running version, if there is one. */
    url: z.string().optional(),
    /** e.g. "in progress", "shipped", "shelved". */
    status: z.string().optional(),
    /** What it is built with, for the one-line summary in the listing. */
    stack: z.array(z.string()).optional().default([]),
  })
});

export const collections = {blogs, notes, courses, projects}
