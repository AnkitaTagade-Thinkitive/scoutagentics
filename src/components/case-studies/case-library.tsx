"use client";

// The searchable library: a glowing search bar in the hero, topic filters, nine cards to a
// page. Every card stays in the page (hidden when filtered out) so all links can be found.
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, SearchX, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tilt } from "@/components/ui/tilt";
import { caseImage, caseStudies } from "@/data/case-studies";
import { live } from "@/data/site";
import { matches, pageList, PER_PAGE } from "@/lib/case-search";
import { cn } from "@/lib/utils";
import { CsHero } from "./cs-hero";

const ALL = "All stories";
const topics = [ALL, ...new Set(caseStudies.map((s) => s.topic))];
const colors: Record<string, string> = {
  Observability: "#38bdf8",
  "Reliability Intelligence": "#2dd4bf",
  "Event Intelligence": "#73fdff",
  "Promise Theory": "#a78bfa",
  "Agent Studio": "#fbbf24",
};

export function CaseLibrary() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(ALL);
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const found = caseStudies.filter((s) => (topic === ALL || s.topic === topic) && matches(s, query));
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const current = Math.min(page, pages);
  /** Position of each story on the current page; stories not in the map are hidden. */
  const onPage = new Map(found.slice((current - 1) * PER_PAGE, current * PER_PAGE).map((s, i) => [s.id, i]));

  const search = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const go = (next: number) => {
    setPage(next);
    resultsRef.current?.scrollIntoView({ block: "start" });
  };
  const reset = () => {
    setTopic(ALL);
    search("");
    inputRef.current?.focus();
  };

  return (
    <>
      <CsHero>
        <form role="search" onSubmit={(e) => {
          e.preventDefault();
          resultsRef.current?.scrollIntoView({ block: "start" });
        }} className="group/search relative mx-auto mt-9 max-w-2xl">
          <span aria-hidden className="absolute -inset-1 rounded-full bg-[linear-gradient(90deg,#0ea5e9,#22d3ee,#2dd4bf,#0ea5e9)] opacity-45 blur-lg transition-opacity group-focus-within/search:opacity-90" />
          <div className="focus-within:border-accent relative flex items-center rounded-full border-2 border-cyan-200/30 bg-[#04141d] transition-colors">
            <Search aria-hidden className="text-accent ml-6 size-6 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Search case studies..."
              aria-label="Search case studies"
              autoComplete="off"
              enterKeyHint="search"
              className="h-16 min-w-0 flex-1 bg-transparent px-4 text-lg caret-white outline-none placeholder:text-white/45 focus-visible:outline-hidden!"
            />
            {query && (
              <button type="button" onClick={() => { search(""); inputRef.current?.focus(); }} aria-label="Clear search" className="mr-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/10">
                <X aria-hidden className="size-5" />
              </button>
            )}
            <button type="submit" className="from-sky-cta to-cyan-cta mr-2 grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-gradient-to-r" aria-label="Show results">
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>
        </form>
      </CsHero>

      <section ref={resultsRef} aria-label="Case studies" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-4 pb-24">
        <style>{`@keyframes cs-in { from { opacity: 0; transform: perspective(900px) rotateX(-24deg) translateY(46px) scale(.94) } to { opacity: 1; transform: none } }`}</style>
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap justify-center gap-2.5">
          {topics.map((t) => {
            const on = topic === t;
            const count = caseStudies.filter((s) => (t === ALL || s.topic === t) && matches(s, query)).length;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setTopic(t);
                  setPage(1);
                }}
                className={cn("flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition", on ? "text-ink border-cyan-200 bg-[#73fdff] shadow-[0_0_28px_rgb(115_253_255/0.55)]" : "border-white/15 bg-white/[0.04] hover:-translate-y-0.5 hover:border-cyan-200/60")}
              >
                {t !== ALL && <span aria-hidden className="size-2.5 rounded-full" style={{ background: on ? "#06141e" : colors[t] }} />}
                {t}
                <span className={cn("rounded-full px-2 text-xs tabular-nums", on ? "bg-ink/15" : "bg-white/10")}>{count}</span>
              </button>
            );
          })}
        </div>

        <p role="status" className="text-muted mt-6 text-center text-sm">
          {found.length === 0 ? "" : `Showing ${(current - 1) * PER_PAGE + 1}–${Math.min(current * PER_PAGE, found.length)} of ${found.length} case studies`}
        </p>

        <ul className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((story) => {
            const position = onPage.get(story.id);
            const color = colors[story.topic];
            return (
              <li key={story.id} hidden={position === undefined} className="motion-safe:animate-[cs-in_0.65s_cubic-bezier(0.22,1,0.36,1)_both]" style={{ animationDelay: `${(position ?? 0) * 70}ms` }}>
                <Tilt depth={9} className="h-full">
                  <SpotlightCard className="h-full rounded-3xl bg-[#08222f]/85! transition-shadow duration-300 hover:shadow-[0_28px_60px_rgb(0_0_0/0.5),0_0_50px_rgb(34_211_238/0.3)]">
                    <a href={live(story.path)} target="_blank" rel="noopener noreferrer" className="group/card relative flex h-full flex-col p-3">
                      <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-[#04141d]">
                        {/* A blurred copy fills the edges, so the whole picture can be shown. */}
                        <Image src={caseImage(story.id)} alt="" aria-hidden fill sizes="64px" className="scale-125 object-cover opacity-55 blur-xl" />
                        <Image src={caseImage(story.id)} alt={story.alt} fill sizes="(min-width: 64rem) 400px, (min-width: 48rem) 50vw, 100vw" className="object-contain transition-transform duration-700 group-hover/card:scale-107" />
                      </span>
                      <span className="mt-4 flex items-center gap-2 px-2 text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color }}>
                        <span aria-hidden className="h-0.5 w-6 rounded-full transition-all duration-500 group-hover/card:w-12" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
                        {story.topic}
                      </span>
                      <h2 className="mt-2.5 px-2 text-lg leading-snug font-bold text-balance">{story.title}</h2>
                      <span className="mt-auto flex items-center justify-between gap-3 px-2 pt-5 pb-1">
                        <span className="text-accent-bright text-sm font-semibold">
                          View Case Study<span className="sr-only"> (opens in a new tab)</span>
                        </span>
                        <span className="grid size-11 place-items-center rounded-full border border-cyan-200/40 transition-all duration-300 group-hover/card:rotate-45 group-hover/card:bg-[#73fdff] group-hover/card:text-slate-950">
                          <ArrowUpRight aria-hidden className="size-5" />
                        </span>
                      </span>
                    </a>
                  </SpotlightCard>
                </Tilt>
              </li>
            );
          })}
        </ul>

        <div hidden={found.length > 0} className="mx-auto mt-10 max-w-md rounded-3xl border border-white/12 bg-white/[0.03] p-10 text-center">
          <SearchX aria-hidden className="text-accent mx-auto size-12" />
          <p className="mt-4 text-lg font-bold">No case studies found matching your search.</p>
          <button type="button" onClick={reset} className="from-sky-cta to-cyan-cta mt-6 cursor-pointer rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold">
            Show all case studies
          </button>
        </div>

        {found.length > PER_PAGE && (
          <nav aria-label="Case study pages" className="mt-14 flex flex-wrap items-center justify-center gap-2">
            <button type="button" onClick={() => go(current - 1)} disabled={current === 1} aria-label="Previous page" className="glass grid size-12 cursor-pointer place-items-center rounded-full disabled:cursor-not-allowed disabled:opacity-35">
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            {pageList(current, pages).map((p, i) =>
              p === "…" ? (
                <span key={`gap-${i}`} aria-hidden className="text-muted px-1">…</span>
              ) : (
                <button key={p} type="button" onClick={() => go(p)} aria-label={`Page ${p}`} aria-current={p === current ? "page" : undefined} className={cn("size-12 cursor-pointer rounded-full text-sm font-bold tabular-nums transition", p === current ? "from-sky-cta to-cyan-cta scale-110 bg-gradient-to-br shadow-[0_0_30px_rgb(34_211_238/0.65)]" : "glass hover:-translate-y-0.5")}>
                  {p}
                </button>
              ),
            )}
            <button type="button" onClick={() => go(current + 1)} disabled={current === pages} aria-label="Next page" className="glass grid size-12 cursor-pointer place-items-center rounded-full disabled:cursor-not-allowed disabled:opacity-35">
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
