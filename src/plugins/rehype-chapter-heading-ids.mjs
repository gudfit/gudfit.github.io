/**
 * Gives every heading an id namespaced by its lesson.
 *
 * The whole-course book puts every lesson on one page, so two lessons that both
 * open a section called "Introduction" would generate the same `#introduction`
 * and every link to either would land on the first. Prefixing by chapter makes
 * the ids unique across the course, and costs nothing on a lesson page read on
 * its own.
 *
 * This runs before Astro's own `rehypeHeadingIds`, which assigns an id only when
 * the heading does not already have one:
 *
 *     if (typeof node.properties.id !== "string") { ...slugify... }
 *
 * so setting the id here wins, and Astro then collects it into the `headings`
 * that `render()` returns. The contents on the book page is built from those,
 * which is why it needs no prefixing of its own — the slugs already carry it.
 */

const HEADINGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

function textOf(node) {
  if (node.type === "text") return node.value;
  return (node.children ?? []).map(textOf).join("");
}

export function rehypeChapterHeadingIds() {
  return (tree, file) => {
    const chapter = file?.data?.astro?.frontmatter?.lesson;
    if (chapter === undefined || chapter === null) return;

    // Two sections of one lesson may share a title, so ids are made unique the
    // way a slugger does it, by counting the repeats.
    const seen = new Map();

    const walk = (node) => {
      if (node.type === "element" && HEADINGS.has(node.tagName)) {
        node.properties = node.properties ?? {};
        if (typeof node.properties.id !== "string") {
          const base = slugify(textOf(node));
          if (base) {
            const n = seen.get(base) ?? 0;
            seen.set(base, n + 1);
            node.properties.id = `${chapter}-${base}${n === 0 ? "" : `-${n}`}`;
          }
        }
      }
      for (const child of node.children ?? []) walk(child);
    };

    walk(tree);
  };
}

export default rehypeChapterHeadingIds;
