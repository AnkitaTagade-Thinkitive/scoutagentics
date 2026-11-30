/** Plain-text search over the documentation: every word typed must appear in the section. */
export type DocEntry = { id: string; label: string; group: string; text: string };

export function searchDocs(entries: DocEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length || query.trim().length < 2) return [];
  return entries
    .map((e) => {
      const label = `${e.group} ${e.label}`.toLowerCase();
      const text = e.text.toLowerCase();
      if (!words.every((w) => label.includes(w) || text.includes(w))) return null;
      // Matches in the title rank first, then the sections that mention the words most.
      const score = words.reduce((sum, w) => sum + (label.includes(w) ? 100 : 0) + Math.min(20, text.split(w).length - 1), 0);
      const at = Math.max(0, text.indexOf(words.find((w) => text.includes(w)) ?? words[0]));
      const from = Math.max(0, at - 60);
      const snippet = `${from > 0 ? "…" : ""}${e.text.slice(from, from + 170).trim()}${from + 170 < e.text.length ? "…" : ""}`;
      return { ...e, score, snippet };
    })
    .filter((r) => r !== null)
    .sort((a, b) => b.score - a.score);
}
