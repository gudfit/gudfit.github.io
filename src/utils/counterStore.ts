/**
 * Numbering for the theorem environments.
 *
 * `amsthm` can put every numbered environment on a single counter tied to the
 * chapter, so a lesson runs Definition 1.1, Theorem 1.2, Lemma 1.3 and no two
 * objects on the page ever share a number. That is what this does.
 *
 * A shared counter is what makes cross-references safe: `Theorem 1.2` names one
 * thing, so `<Ref>` can resolve it without ambiguity, and nothing has to be
 * renumbered by hand when a definition is inserted halfway up a lesson.
 *
 * The chapter label is the lesson key (`1`, `1a`, `2`), so a block gets the same
 * number whether it is read on its own lesson page or in the whole-course book,
 * where every lesson is concatenated. State is keyed by page for that reason:
 * the book is one page on which the chapter changes several times.
 */

interface Chapter {
  label: string | null;
  item: number;
}

const store = new Map<string, Chapter>();

/** Open a chapter: later blocks number `label.1`, `label.2`, ... */
export function setChapter(pageId: string, label: string | null): void {
  store.set(pageId, { label: label === null ? null : String(label), item: 0 });
}

/**
 * The next number on the page's shared counter. `kind` is accepted so callers
 * read naturally, but it deliberately does not select a counter of its own.
 */
export function increment(pageId: string, _kind?: string): string {
  const chapter = store.get(pageId) ?? { label: null, item: 0 };
  chapter.item += 1;
  store.set(pageId, chapter);
  return chapter.label === null ? String(chapter.item) : `${chapter.label}.${chapter.item}`;
}
