# Archive

Retired content. Nothing in here is deleted, and nothing in here is built.

This folder sits outside every collection base in `src/content.config.ts`, and the
collection globs also skip any `_archive/` folder nested inside `blogs/`, `notes/`,
`courses/`, or `projects/`. So a page disappears from the site the moment it lands
here, and comes back the moment it is moved out.

## What's here

- `blogs/` — posts from before the site became a study blog: the maths roadmap
  (Episode 2), the maths fast track (Episode 3), the BICO write-up, and a poem.
- `notes/` — the old standalone note series (`Y0A`–`Y1B`: logic, precalculus,
  analysis, algebra, discrete, geometry, dynamics).
- `projects/` — the retired course series (MA0 differentiation and integration,
  linear algebra A1, calculus 1, mechanics 1, the old analysis-I, and the tutorial
  template). Named `projects/` because that is what the courses collection was
  called when they were retired; the live one is now `courses/`.

## What is still live

Two posts, kept deliberately:

- `blogs/cracked.md` — Episode 1: The Awakening (Becoming Cracked), 16/10/2024
- `blogs/physics.md` — Episode 4: A Physicist's Trajectory (Fast Track), 21/11/2024

plus whatever is currently being taught, under `courses/`.

Episodes 2 and 3 are the maths half of the same series and read as the natural
counterparts of Episode 4, so it is worth saying plainly that their absence is a
decision and not an oversight: asked directly on 9 Aug 2026, the answer was the
two posts above and nothing else. Leave them archived.

## Restoring something

```sh
git mv src/data/markdown/_archive/blogs/roadmap.md src/data/markdown/blogs/
```

## Retiring something

```sh
git mv src/data/markdown/notes/some-note.md src/data/markdown/_archive/notes/
git mv src/data/markdown/courses/some-course src/data/markdown/_archive/projects/
```

Setting `draft: true` in a page's frontmatter also hides it, but it keeps the file
in the collection. Moving it here is the cleaner option for anything being retired
for good.
