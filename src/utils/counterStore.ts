const store = new Map<string, Record<string, number>>();

export function resetCounters(
  pageId: string,
  values: Record<string, number>,
) {
  store.set(pageId, { ...values });
}

export function increment(pageId: string, kind: string): number {
  const key = kind.toLowerCase();
  const counters = store.get(pageId) ?? {};
  counters[key] = (counters[key] ?? 0) + 1;
  store.set(pageId, counters);
  return counters[key];
}
