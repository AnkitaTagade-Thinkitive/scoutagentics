/** Search and paging rules, matching the script on the live Case Studies page. */
export const PER_PAGE = 9;

export function matches(story: { title: string; searchTitle: string; alt: string }, query: string) {
  const term = query.toLowerCase().trim();
  return term === "" || `${story.searchTitle} ${story.title} ${story.alt}`.toLowerCase().includes(term);
}

/** First, last and the current page with one either side; a gap of one shows its number. */
export function pageList(current: number, total: number): (number | "…")[] {
  const shown: number[] = [];
  for (let i = 1; i <= total; i++) if (i === 1 || i === total || (i >= current - 1 && i <= current + 1)) shown.push(i);
  const list: (number | "…")[] = [];
  let last = 0;
  for (const page of shown) {
    if (last && page - last === 2) list.push(last + 1);
    else if (last && page - last > 2) list.push("…");
    list.push(page);
    last = page;
  }
  return list;
}
