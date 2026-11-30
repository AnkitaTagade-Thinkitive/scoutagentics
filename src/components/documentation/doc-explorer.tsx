"use client";

// The documentation reader: search, a grouped sidebar and one section at a time. The address
// bar holds the section, so every section can be linked to. All sections stay in the page.
import { ArrowLeft, ArrowRight, BookOpen, ChartLine, ChevronDown, CircleHelp, Code, Cog, FileSearch, GraduationCap, Menu, Monitor, Plug, Search, Shield, Box, Bot, X, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { searchDocs, type DocEntry } from "@/lib/doc-search";
import { cn } from "@/lib/utils";

/** The live sidebar's icons, by their names there. */
const icons: Record<string, LucideIcon> = {
  "book-open": BookOpen, cube: Box, desktop: Monitor, "chart-line": ChartLine, cogs: Cog, code: Code,
  "graduation-cap": GraduationCap, robot: Bot, "shield-alt": Shield, plug: Plug, "question-circle": CircleHelp,
};

export type DocGroup = { title: string; icon: string; items: { id: string; label: string }[] };

/** The section named in the address bar. Other anchors, such as the footer's, are ignored. */
function createHashStore(ids: Set<string>, first: string) {
  let last = first;
  const read = () => {
    const hash = window.location.hash.slice(1);
    if (ids.has(hash)) last = hash;
    return last;
  };
  return {
    read,
    subscribe: (onChange: () => void) => {
      window.addEventListener("hashchange", onChange);
      return () => window.removeEventListener("hashchange", onChange);
    },
  };
}

export function DocExplorer({ groups, entries, sections }: { groups: DocGroup[]; entries: DocEntry[]; sections: Record<string, ReactNode> }) {
  const [store] = useState(() => createHashStore(new Set(entries.map((e) => e.id)), entries[0].id));
  const active = useSyncExternalStore(store.subscribe, store.read, () => entries[0].id);
  const [query, setQuery] = useState("");
  /** Groups the reader has opened or closed by hand. The current group is open unless closed. */
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const [menu, setMenu] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const results = useMemo(() => searchDocs(entries, query), [entries, query]);
  const searching = query.trim().length >= 2;

  const index = entries.findIndex((e) => e.id === active);
  const entry = entries[index];

  const toTop = () => topRef.current?.scrollIntoView({ block: "start" });

  // Bring the new section's start into view, including when the page opens on a linked one.
  const shown = useRef<string | null>(null);
  useEffect(() => {
    if (shown.current === null) {
      shown.current = active;
      if (window.location.hash.slice(1) === active) topRef.current?.scrollIntoView({ block: "start" });
      return;
    }
    if (shown.current !== active) {
      shown.current = active;
      topRef.current?.scrollIntoView({ block: "start" });
    }
  }, [active]);

  /** Closes the search and phone menu; the link itself changes the address. */
  const picked = (id: string) => {
    setQuery("");
    setMenu(false);
    setToggled({});
    if (id === active) toTop();
  };

  return (
    <div ref={topRef} className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6">
      <div role="search" className="relative mx-auto -mt-2 mb-10 max-w-2xl">
        <span aria-hidden className="absolute -inset-1 rounded-full bg-[linear-gradient(90deg,#0ea5e9,#22d3ee,#2dd4bf)] opacity-35 blur-lg" />
        <div className="focus-within:border-accent relative flex items-center rounded-full border-2 border-cyan-200/30 bg-[#04141d]">
          <Search aria-hidden className="text-accent ml-5 size-5 shrink-0" />
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setQuery("")} placeholder="Search the documentation..." aria-label="Search the documentation" autoComplete="off" className="h-14 min-w-0 flex-1 bg-transparent px-4 text-base caret-white outline-none placeholder:text-white/45 focus-visible:outline-hidden!" />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="mr-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/10">
              <X aria-hidden className="size-5" />
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8">
        <aside>
          <button type="button" aria-expanded={menu} aria-controls="doc-nav" onClick={() => setMenu((v) => !v)} className="glass flex w-full cursor-pointer items-center gap-3 rounded-2xl p-4 text-left lg:hidden">
            <Menu aria-hidden className="text-accent size-5 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="text-muted block text-xs font-bold tracking-wider uppercase">Browse topics</span>
              <span className="block truncate font-bold">{entry.group} · {entry.label}</span>
            </span>
            <ChevronDown aria-hidden className={cn("size-5 transition-transform", menu && "rotate-180")} />
          </button>
          <nav id="doc-nav" aria-label="Documentation sections" className={cn("mt-3 rounded-3xl border border-white/12 bg-[#06171f]/90 p-3 lg:sticky lg:top-24 lg:mt-0 lg:block lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto lg:[scrollbar-width:thin]", !menu && "hidden")}>
            <h2 className="text-muted px-3 pt-2 pb-3 text-xs font-bold tracking-[0.25em] uppercase">Navigation</h2>
            <ul className="space-y-1">
              {groups.map((g, gi) => {
                const Icon = icons[g.icon] ?? BookOpen;
                const current = g.items.some((i) => i.id === active);
                const open = toggled[g.title] ?? current;
                return (
                  <li key={g.title}>
                    <button type="button" aria-expanded={open} aria-controls={`doc-group-${gi}`} onClick={() => setToggled({ ...toggled, [g.title]: !open })} className={cn("flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition-colors hover:bg-white/8", current && "text-accent-bright")}>
                      <Icon aria-hidden className="text-accent size-4.5 shrink-0" />
                      <span className="min-w-0 flex-1">{g.title}</span>
                      <ChevronDown aria-hidden className={cn("size-4 shrink-0 transition-transform", !open && "-rotate-90")} />
                    </button>
                    <ul id={`doc-group-${gi}`} hidden={!open} className="mt-1 mb-2 ml-5 space-y-0.5 border-l border-white/12 pl-3">
                      {g.items.map((item) => {
                        const on = item.id === active;
                        return (
                          <li key={item.id}>
                            <a href={`#${item.id}`} onClick={() => picked(item.id)} aria-current={on ? "page" : undefined} className={cn("block rounded-lg px-3 py-2 text-sm transition-colors", on ? "bg-cyan-400/15 font-bold text-white shadow-[inset_3px_0_0_#73fdff]" : "text-body hover:bg-white/8 hover:text-white")}>
                              {item.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          {searching && (
            <div className="rounded-3xl border border-cyan-300/30 bg-[#06171f]/90 p-5 sm:p-8">
              <p role="status" className="text-muted text-sm">
                {results.length === 0 ? `No sections match “${query.trim()}”.` : `${results.length} ${results.length === 1 ? "section matches" : "sections match"} “${query.trim()}”`}
              </p>
              {results.length === 0 && <FileSearch aria-hidden className="text-accent mx-auto mt-8 mb-2 size-12" />}
              <ul className="mt-4 space-y-3">
                {results.map((r) => (
                  <li key={r.id}>
                    <a href={`#${r.id}`} onClick={() => picked(r.id)} className="block rounded-2xl border border-white/12 bg-white/[0.03] p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/60">
                      <span className="text-accent text-xs font-bold tracking-wider uppercase">{r.group}</span>
                      <span className="mt-1 block text-lg font-bold">{r.label}</span>
                      <span className="text-body mt-1 block text-sm leading-relaxed">
                        <Marked text={r.snippet} query={query} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <article hidden={searching} className="text-body overflow-hidden rounded-3xl border border-white/12 bg-[#06171f]/90 shadow-[0_30px_80px_rgb(0_0_0/0.45)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-9">
              <p className="text-sm">
                <span className="text-accent font-bold">{entry.group}</span>
                <span aria-hidden className="text-muted"> / </span>
                <span className="text-white">{entry.label}</span>
              </p>
              <p className="text-muted text-xs tabular-nums">Section {index + 1} of {entries.length}</p>
            </div>
            {/* How far through the documentation this section is. */}
            <div aria-hidden className="h-1 bg-white/8">
              <span className="from-sky-cta to-accent-bright block h-full bg-gradient-to-r transition-[width] duration-500" style={{ width: `${((index + 1) / entries.length) * 100}%` }} />
            </div>

            <div className="px-5 py-7 sm:px-9 sm:py-9">
              {entries.map((e) => (
                <section key={e.id} id={e.id} hidden={e.id !== active} aria-label={e.label} className="motion-safe:animate-[doc-in_0.45s_ease-out]">
                  {sections[e.id]}
                </section>
              ))}
            </div>

            <nav aria-label="Previous and next section" className="grid gap-3 border-t border-white/10 p-5 sm:grid-cols-2 sm:px-9">
              {[-1, 1].map((step) => {
                const other = entries[index + step];
                if (!other) return <span key={step} />;
                return (
                  <a key={step} href={`#${other.id}`} onClick={() => picked(other.id)} className={cn("group/step flex items-center gap-4 rounded-2xl border border-white/12 p-4 transition hover:border-cyan-300/60 hover:bg-cyan-400/10", step > 0 && "flex-row-reverse text-right")}>
                    {step < 0 ? <ArrowLeft aria-hidden className="text-accent size-5 shrink-0 transition-transform group-hover/step:-translate-x-1" /> : <ArrowRight aria-hidden className="text-accent size-5 shrink-0 transition-transform group-hover/step:translate-x-1" />}
                    <span className="min-w-0 flex-1">
                      <span className="text-muted block text-xs font-bold tracking-wider uppercase">{step < 0 ? "Previous" : "Next"}</span>
                      <span className="block font-bold text-white">{other.label}</span>
                    </span>
                  </a>
                );
              })}
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
}

/** Highlights the searched words inside a snippet. */
function Marked({ text, query }: { text: string; query: string }) {
  const words = query.trim().split(/\s+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${words.join("|")})`, "gi"));
  // With one capturing group, the matches are the odd-numbered parts.
  return parts.map((part, i) => (i % 2 ? <mark key={i} className="rounded bg-cyan-300/30 px-0.5 text-white">{part}</mark> : part));
}
