"use client";

// "Three views" (custom): the same thirteen agents fly between an org chart, a network and
// an app-style home screen. Scrolling drives it while the stage is pinned.
import { ArrowRight, Network, Smartphone, Workflow, X, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { agentImage, OPEN_AGENT_EVENT, workforce, type Agent } from "@/data/workforce";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const views: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Org Chart", text: "Your agents laid out like an org chart — the Director at the center, every manager reporting in.", icon: Workflow },
  { title: "Network", text: "Watch how agents connect and collaborate across your organization in a live network.", icon: Network },
  { title: "Groups", text: "A familiar, app-style home screen — tap any agent to open it and get to work.", icon: Smartphone },
];

type Spot = { x: number; y: number; size: number };

const round = (n: number) => Number(n.toFixed(2));

/** Positions are percentages of the square stage. Index 0 is the Director. */
const orgChart: Spot[] = workforce.map((_, i) => {
  if (i === 0) return { x: 50, y: 49, size: 19 };
  const angle = ((i - 1) / 12) * Math.PI * 2 - Math.PI / 2;
  return { x: round(50 + 40 * Math.cos(angle)), y: round(49 + 40 * Math.sin(angle)), size: 10.5 };
});

const network: Spot[] = [
  [47, 46, 15], [20, 13, 11], [52, 9, 9], [83, 15, 12], [68, 31, 9], [89, 49, 10], [72, 66, 12],
  [85, 86, 9], [53, 82, 11], [27, 88, 10], [30, 65, 9], [10, 55, 12], [23, 36, 9],
].map(([x, y, size]) => ({ x, y, size }));

/** The Director sits above a 4 × 3 grid of app icons. */
const groups: Spot[] = workforce.map((_, i) => {
  if (i === 0) return { x: 50, y: 17, size: 17 };
  const n = i - 1;
  return { x: 20 + (n % 4) * 20, y: 40 + Math.floor(n / 4) * 21, size: 12.5 };
});

const layouts = [orgChart, network, groups];

const spokes: [number, number][] = Array.from({ length: 12 }, (_, i) => [0, i + 1]);
/** Example connections for the network view: illustrative, not product data. */
const links: [number, number][] = [
  [0, 4], [0, 6], [0, 8], [0, 10], [0, 12], [0, 2], [1, 2], [1, 12], [2, 3], [3, 4], [3, 5], [4, 5],
  [5, 6], [6, 7], [6, 8], [7, 8], [8, 9], [9, 10], [9, 11], [10, 11], [11, 12], [12, 10], [4, 2],
];

/** Pinned scrolling needs a reasonably tall screen and motion enabled. */
const PIN_QUERY = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";

export function ThreeViews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [view, setView] = useState(0);
  const [open, setOpen] = useState<Agent | null>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!window.matchMedia(PIN_QUERY).matches) return;
    const next = Math.max(0, Math.min(views.length - 1, Math.floor(v * views.length)));
    setView((current) => {
      if (current !== next) setOpen(null);
      return next;
    });
  });

  // When pinned, choosing a view scrolls to its stretch of the track so both stay in step.
  const select = (i: number) => {
    setOpen(null);
    const track = trackRef.current;
    if (!track || !window.matchMedia(PIN_QUERY).matches) return setView(i);
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / views.length) * (track.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  const spots = layouts[view];

  return (
    <section id="views" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-24 pb-8">
      <SectionHeading
        eyebrow="Your workforce, your view"
        title="One workforce."
        accent="Three ways to see it."
        description="However your team thinks about work, Mission Control shows your agents the way that makes sense to you."
      />

      <div ref={trackRef} className="mt-12 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:mt-4 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-[340vh]">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:sticky [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:top-0 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-dvh [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:content-center [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:justify-center [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:pt-20">
          <div>
            {/* All three descriptions stay readable on large screens; small screens show the active one. */}
            <ol className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-4">
              {views.map((v, i) => {
                const on = view === i;
                return (
                  <li key={v.title}>
                    <button
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={on}
                      className={cn(
                        "relative flex w-full cursor-pointer flex-col items-center gap-2 overflow-hidden rounded-2xl border p-3 text-center transition lg:flex-row lg:items-start lg:gap-4 lg:p-5 lg:text-left",
                        on ? "border-cyan-300/70 bg-cyan-400/12 shadow-[0_0_36px_rgb(34_211_238/0.25)]" : "border-white/12 bg-white/[0.03] hover:border-white/30",
                      )}
                    >
                      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl lg:size-12", on ? "bg-accent text-ink" : "text-accent bg-white/8")}>
                        <v.icon aria-hidden className="size-5 lg:size-6" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold sm:text-base lg:text-2xl">{v.title}</span>
                        <span className="text-body mt-1.5 hidden text-sm leading-relaxed lg:block">{v.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p aria-hidden className="text-body mt-3 min-h-10 text-center text-sm lg:hidden">{views[view].text}</p>
          </div>

          <div className="relative mx-auto w-full max-w-[min(660px,calc(100dvh-8rem))] max-lg:[@media(min-height:600px)]:max-w-[min(660px,calc(100dvh-20rem))]">
            <div className="relative aspect-square" style={{ containerType: "inline-size" }}>
              <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgb(34_211_238/0.18),transparent_68%)]" />
              {/* Device frame that closes around the grid in the Groups view. */}
              <motion.div
                aria-hidden
                initial={false}
                animate={{ opacity: view === 2 ? 1 : 0, scale: view === 2 ? 1 : 1.18 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="bg-ink/70 absolute inset-x-[6%] inset-y-[1%] rounded-[8cqw] border-[1.2cqw] border-slate-700/80 shadow-[0_0_70px_rgb(34_211_238/0.25)]"
              />

              <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none">
                <motion.g initial={false} animate={{ opacity: view === 0 ? 1 : 0 }} transition={{ duration: 0.4, delay: view === 0 ? 0.55 : 0 }}>
                  <circle cx="50" cy="49" r="40" stroke="#73fdff" strokeOpacity="0.35" strokeWidth="0.2" strokeDasharray="0.7 1" />
                  <circle cx="50" cy="49" r="25" stroke="#fff" strokeOpacity="0.12" strokeWidth="0.2" />
                  <Wires edges={spokes} spots={orgChart} />
                </motion.g>
                <motion.g initial={false} animate={{ opacity: view === 1 ? 1 : 0 }} transition={{ duration: 0.4, delay: view === 1 ? 0.55 : 0 }}>
                  <Wires edges={links} spots={network} busy />
                </motion.g>
              </svg>

              <ul aria-label={`${views[view].title} view of the AI workforce`}>
                {workforce.map((a, i) => {
                  const s = spots[i];
                  return (
                    <motion.li
                      key={a.id}
                      initial={false}
                      animate={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}%` }}
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 14, delay: i * 0.028 }}
                      className="absolute z-10"
                      style={{ x: "-50%", y: "-50%" }}
                    >
                      <button type="button" onClick={() => setOpen(a)} className="group/agent block w-full cursor-pointer rounded-[22%]">
                        <Image
                          src={agentImage(a.id)}
                          alt=""
                          width={128}
                          height={128}
                          className={cn(
                            "aspect-square w-full transition-[border-radius,scale] duration-500 group-hover/agent:scale-112",
                            view === 2 ? "rounded-[26%]" : "rounded-full",
                            i === 0 ? "shadow-[0_0_0_2px_#22d3ee,0_0_40px_rgb(34_211_238/0.6)]" : "shadow-[0_0_0_2px_rgb(115_253_255/0.4),0_8px_20px_rgb(0_0_0/0.55)]",
                          )}
                        />
                        <span className="absolute top-full left-1/2 mt-[0.8cqw] -translate-x-1/2 text-[2.5cqw] leading-tight font-semibold whitespace-nowrap [text-shadow:0_1px_6px_#000]">
                          {a.name}
                        </span>
                        <span className="sr-only">{`, ${a.role}. Open.`}</span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <AnimatePresence>
                {open && (
                  <motion.div
                    key={open.id}
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    className="bg-ink/95 absolute inset-[18%] z-30 flex flex-col items-center justify-center rounded-[8cqw] border border-cyan-300/50 p-4 text-center shadow-[0_0_80px_rgb(34_211_238/0.4)] backdrop-blur-md"
                  >
                    <button type="button" onClick={() => setOpen(null)} aria-label="Close agent card" className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full border border-white/20 hover:bg-white/10">
                      <X aria-hidden className="size-4" />
                    </button>
                    <Image src={agentImage(open.id)} alt="" width={160} height={160} className="size-[22cqw] rounded-full ring-2 ring-cyan-300" />
                    <p className="mt-3 text-[5cqw] leading-tight font-bold">{open.name}</p>
                    <p className={cn(gradientText, "mt-1 text-[2.8cqw] font-semibold tracking-[0.14em] uppercase")}>{open.role}</p>
                    <a
                      href="#agent-doors"
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent(OPEN_AGENT_EVENT, { detail: open.id }));
                        setOpen(null);
                      }}
                      className="from-sky-cta to-cyan-cta mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-5 py-2.5 text-sm font-semibold"
                    >
                      Open this agent&apos;s door <ArrowRight aria-hidden className="size-4" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <p className="text-muted mt-5 text-center text-xs">
              {view === 1 ? "Network connections shown here are an example." : "Tap any agent to open it."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Wires({ edges, spots, busy = false }: { edges: [number, number][]; spots: Spot[]; busy?: boolean }) {
  return edges.map(([from, to], i) => {
    const line = { x1: spots[from].x, y1: spots[from].y, x2: spots[to].x, y2: spots[to].y };
    return (
      <g key={`${from}-${to}`}>
        <line {...line} stroke="#73fdff" strokeOpacity={busy ? 0.3 : 0.22} strokeWidth="0.2" />
        <line
          {...line}
          pathLength={100}
          stroke={busy && i % 3 === 0 ? "#2dd4bf" : "#73fdff"}
          strokeWidth="0.75"
          strokeLinecap="round"
          strokeDasharray="8 92"
          className="animate-pulse-line motion-reduce:hidden"
          style={{ animationDelay: `${-((i * 7) % 13) * 0.2}s`, animationDirection: busy && i % 2 ? "reverse" : "normal" }}
        />
      </g>
    );
  });
}
