# Gudfit Website

This is a website made with [Astro](https://astro.build/), CSS handled with [Tailwind](https://tailwindcss.com/)

## Usage

Markdown data for pages is stored at `./src/data/markdown`\

Respectively:

- `./src/data/markdown/blogs/` for Blogs
- `./src/data/markdown/notes/` for Notes
- `./src/data/markdown/projects/` for Projects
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

## Changing Accent Colors

To change the colors we will have to look at two places:

- `./tailwind.config.mjs` where you are free to edit the hexcode of each color type (e.g 'blogs')
- `./src/components/Filter.astro` where you must also change the corresponding colors in the following switch case statement:

```js
switch (type) {
  case "blogs":
    color = "#FF5457";
    break;
  case "notes":
    color = "#7F5BF2";
    break;
  case "projects":
    color = "#3CFF93";
  default:
    color = "white";
    break;
}
```

## Changing Markdown Style and Adding CSS Rules for Markdown

You can add CSS for the generated markdown content under the `<style>` tag at `./src/layouts/Layout.astro`\

## Linking to things

PDFs are stored at `"./public/pdfs/"` since they are stored there, you must link to them directly, omitting the `./public/` part.\
Example: `href="/pdfs/ResearchProposalDraft.pdf"`

This is not true for things that are not inside of the `./public` directory, you must specify the full relative path to those.

## Running the website locally

Note: Urls like `localhost/blogs/cracked` need to be typed by hand because routing is different on dev server vs production

| Command                    | Action                                           |
| :------------------------- | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies (Run this first)           |
| `pnpm run dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm run build`           | Build your production site to `./dist/`          |
| `pnpm run preview`         | Preview your build locally, before deploying     |
| `pnpm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm run astro -- --help` | Get help using the Astro CLI                     |
