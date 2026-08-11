/**
 * Short ids for markup that needs one and has nothing to name itself with — a
 * radio group, say, where the browser groups by `name` and the page has no
 * name to give.
 *
 * Counted per scope rather than drawn at random, so a page rebuilt without
 * being edited comes out byte for byte the same.
 */

const counts = new Map<string, number>();

export function uid(scope: string): number {
  const next = (counts.get(scope) ?? 0) + 1;
  counts.set(scope, next);
  return next;
}
