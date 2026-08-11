# Gudfit Website

This is a website made with [Astro](https://astro.build/), CSS handled with [Tailwind](https://tailwindcss.com/)

## Usage

Markdown data for pages is stored at `./src/data/markdown`\

Respectively:

- `./src/data/markdown/projects/` for Courses, the lecture-by-lecture write-ups
- `./src/data/markdown/notes/` for Notes, write-ups that outlive a single class
- `./src/data/markdown/blogs/` for Blogs, the writing behind the courses
- `./src/data/markdown/about.md` for the About Page

Markdown files are divded in two sections, metadata, and content.\
Metadata goes at the top of the markdown file, with an opening three dashes, the metadata, and a closing three dashes, and looks like this:

```js
---
title: "Title of the Content"
date: 2020-11-05 11:20:38
description: "Lorem Ipsum"
tags: ["tag1", "tag2"]
---
```

Those fields are **required.**\
Tags can be left empty like so: `tags: []`\

Everything under this is normal markdown.

## Writing a lecture

Each course is a book: `projects/<course>.mdx` is its title page and table of
contents, and every page under `projects/<course>/` is a chapter.

```yaml
---
title: "Lesson 7AM: The Chain Rule"
date: 2026-03-23 # the day it was taught
description: "..."
kind: "lesson" # "lesson" for a lecture, "supplement" for a recitation or sheet
lesson: 7a # sorts the contents; the integer groups a week together
---
```

A page belongs to the course folder it sits in, so renaming a course moves its
chapters with it. `tutorial: "<course>"` is only needed for a page filed outside
its own course folder.

Recitations, exercise sheets, and homework go in `recitations/`, `exercises/`, or
`homework/` under the course folder with `kind: "supplement"`, and are indented
under their lecture in the contents.

### Adding to a lecture already posted

When there is no new class, add to the last lecture page instead of starting a
new one, and record what was added:

```yaml
updated: 2026-03-27
revisions:
  - date: 2026-03-27
    note: "Four solved optimisation exercises and a second proof of the MVT."
```

The page is then marked as revised in the contents, on the home page, and at the
top of the chapter, and the notes are listed under "Added since the lecture".

### Environments and cross-references

Blocks live in `src/components/mdx/`: `DefinitionBlock`, `TheoremBlock`,
`PropositionBlock`, `LemmaBlock`, `CorollaryBlock`, `ExampleBlock`, `ProofBlock`,
`RemarkBlock`, `NoteBlock`, `ProblemBlock`, `ExerciseBlock`, and `Exercises`.

Numbering runs on a per-page counter seeded by `CounterInit`, so a course can
number straight through from one lecture to the next. Give a block a `label` and
point at it with `Ref`:

```mdx
<TheoremBlock label="thm:mvt" title="Mean Value Theorem">...</TheoremBlock>

By <Ref to="thm:mvt" /> the derivative vanishes somewhere.   {/* Theorem 28 */}
See <Ref to="thm:mvt" short /> above.                        {/* 28 */}
The <Ref to="thm:mvt" text="mean value theorem" /> gives...  {/* your wording */}
```

References resolve in the browser, so they may point forwards to a block defined
later on the page. An unresolved label is drawn in red.

Exercises close a chapter:

```mdx
<Exercises note="The last two are harder.">
  <ExerciseBlock label="ex:7-1">...</ExerciseBlock>
</Exercises>
```

## Retiring content

`src/data/markdown/_archive/` sits outside every collection, so anything moved
there leaves the site without being deleted. See its README.

## Changing Accent Colors

To change the colors we will have to look at two places:

- `./tailwind.config.mjs` where you are free to edit the hexcode of each color type (e.g 'blogs')
- `./src/components/Filter.astro` where the tag buttons set their colour from the
  browser, so the same hexcodes are repeated in `yearColors` and in `getTagColor`

## Changing Markdown Style and Adding CSS Rules for Markdown

You can add CSS for the generated markdown content under the `<style>` tag at `./src/layouts/Layout.astro`\

## Linking to things

PDFs are stored at `"./public/pdfs/"` since they are stored there, you must link to them directly, omitting the `./public/` part.\
Example: `href="/pdfs/ResearchProposalDraft.pdf"`

This is not true for things that are not inside of the `./public` directory, you must specify the full relative path to those.

## Running the website locally

| Command                    | Action                                           |
| :------------------------- | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies (Run this first)           |
| `pnpm run dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm run build`           | Build your production site to `./dist/`          |
| `pnpm run preview`         | Preview your build locally, before deploying     |
| `pnpm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm run astro -- --help` | Get help using the Astro CLI                     |
