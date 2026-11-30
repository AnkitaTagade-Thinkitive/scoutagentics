"use client";

// "Shadow agent X-ray" (custom, illustrative): a lens reveals agents hiding behind the
// ordinary org view. It sweeps by itself until the visitor takes over.
import { ArrowRight, Bot, Building2, Eye, EyeOff, ScanSearch } from "lucide-react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const rooms = ["Finance", "Operations", "Marketing", "Engineering", "Support", "HR"];

/** Where the hidden agents sit, as percentages of the scanner. */
const shadows = [
  { x: 14, y: 30 }, { x: 28, y: 72 }, { x: 44, y: 22 }, { x: 52, y: 62 },
  { x: 68, y: 33 }, { x: 80, y: 76 }, { x: 87, y: 20 },
];

export function Discovery() {
  const scanRef = useRef<HTMLDivElement>(null);
  const manualUntil = useRef(0);
  const inView = useInView(scanRef, { amount: 0.3 });
  const reduceMotion = usePrefersReducedMotion();
  const [found, setFound] = useState<number[]>([]);
  const [all, setAll] = useState(false);

  // The lens position lives in CSS variables, so moving it never re-renders the page.
  const aim = useRef((xPct: number, yPct: number) => {
    const el = scanRef.current;
    if (!el) return;
    el.style.setProperty("--x", `${xPct}%`);
    el.style.setProperty("--y", `${yPct}%`);
    const { width, height } = el.getBoundingClientRect();
    const hits = shadows.flatMap((s, i) => (Math.hypot(((s.x - xPct) / 100) * width, ((s.y - yPct) / 100) * height) < 70 ? [i] : []));
    if (hits.length) setFound((list) => (hits.every((h) => list.includes(h)) ? list : [...new Set([...list, ...hits])]));
  });

  useEffect(() => {
    if (!inView || reduceMotion || all) return;
    let frame = 0;
    let t = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50);
      last = now;
      if (now > manualUntil.current) {
        t += elapsed / 1000;
        aim.current(50 + 40 * Math.sin(t * 0.62), 50 + 30 * Math.sin(t * 1.17 + 1));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, all]);

  const follow = (e: React.PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    manualUntil.current = performance.now() + 3500;
    aim.current(((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 100);
  };

  const showAll = all || reduceMotion;
  const count = showAll ? shadows.length : found.length;

  return (
    <section id="discovery" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Start with Discovery · ATP</p>
        <h2 className="mt-5 text-3xl sm:text-[2.75rem] leading-[1.05] font-extrabold tracking-tight text-balance">
          <span className="text-soft/60">Most organizations don&apos;t need more AI.</span>{" "}
          <span className={cn(gradientText, "block pb-1")}>They need to know where AI will create value.</span>
        </h2>
      </div>

      <div
        ref={scanRef}
        onPointerMove={follow}
        onPointerDown={follow}
        className="relative mx-auto mt-12 aspect-[4/5] max-w-5xl cursor-crosshair touch-pan-y overflow-hidden rounded-3xl border border-white/15 select-none sm:aspect-[16/9]"
        style={{ "--x": "30%", "--y": "45%" } as React.CSSProperties}
      >
        {/* What the organization sees: quiet departments. */}
        <FloorPlan />
        {/* What discovery sees: only visible inside the lens. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[#03121c]"
          style={{ clipPath: showAll ? "circle(150% at 50% 50%)" : "circle(var(--lens, 96px) at var(--x) var(--y))" }}
        >
          <div className="absolute inset-0 [background-image:linear-gradient(rgb(115_253_255/0.2)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.2)_1px,transparent_1px)] [background-size:28px_28px]" />
          <FloorPlan xray />
          {shadows.map((s, i) => (
            <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className="absolute -inset-2 animate-ping rounded-full border border-amber-300 motion-reduce:hidden" />
              <span className="grid size-11 place-items-center rounded-full bg-amber-300 text-slate-950 shadow-[0_0_30px_#fcd34d]">
                <Bot className="size-6" />
              </span>
              <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap text-amber-200">Shadow agent</span>
            </span>
          ))}
        </div>
        {!showAll && (
          <span
            aria-hidden
            className="pointer-events-none absolute size-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-200 shadow-[0_0_44px_#22d3ee,inset_0_0_30px_rgb(34_211_238/0.4)]"
            style={{ left: "var(--x)", top: "var(--y)" }}
          >
            <ScanSearch className="bg-ink text-accent-bright absolute -right-1 -bottom-1 size-10 rounded-full border border-cyan-200 p-2" />
          </span>
        )}
      </div>

      <div className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-between gap-4">
        <p role="status" className="text-lg font-bold">
          <span className="text-amber-300 tabular-nums">{count}</span> of {shadows.length} example shadow agents found
        </p>
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => {
              if (all) setFound([]);
              setAll(!all);
            }}
            aria-pressed={all}
            className="glass flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
          >
            {all ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
            {all ? "Hide and search again" : "Reveal all"}
          </button>
        )}
        <p className="text-muted w-full text-xs">Illustration: move the lens or tap the picture. The rooms and agents are examples, not a scan of any real company.</p>
      </div>

      <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-soft text-lg leading-relaxed">
            Scout&apos;s Agentic Transformation Platform is your path from digital to AI transformation. AI agents analyze your organization, discover the shadow agents already in use, assess your highest-value agentic opportunities, and prioritize them by business impact and ROI.
          </p>
          <p className="mt-6 border-l-4 border-cyan-300 pl-5 text-2xl leading-snug font-bold sm:text-3xl">This takes AI from hype to an actionable roadmap.</p>
          <a href="#agentic-domains" className="text-accent-bright mt-6 inline-flex items-center gap-2 font-semibold hover:underline">
            See ATP <ArrowRight aria-hidden className="size-4" />
          </a>
        </Reveal>
        <motion.div
          data-reveal
          initial={{ opacity: 0, rotateY: -28, rotateX: 8, y: 40 }}
          whileInView={{ opacity: 1, rotateY: -8, rotateX: 3, y: 0 }}
          whileHover={{ rotateY: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          style={{ transformPerspective: 1200 }}
          className="overflow-hidden rounded-2xl border border-cyan-300/40 shadow-[0_30px_80px_rgb(0_0_0/0.5),0_0_60px_rgb(34_211_238/0.25)]"
        >
          <Image src="/images/atp/workspace.webp" alt="Scout ATP assessment workspace: service catalog evidence upload and analysis console" width={780} height={580} className="h-auto w-full" />
        </motion.div>
      </div>
    </section>
  );
}

function FloorPlan({ xray = false }: { xray?: boolean }) {
  return (
    <div aria-hidden className={cn("absolute inset-0 grid grid-cols-2 grid-rows-3 gap-3 p-3 sm:grid-cols-3 sm:grid-rows-2", !xray && "bg-navy-2")}>
      {rooms.map((room) => (
        <div key={room} className={cn("flex flex-col justify-between rounded-2xl border p-4", xray ? "border-cyan-300/50" : "border-white/10 bg-white/[0.04]")}>
          <span className={cn("flex items-center gap-2 text-sm font-semibold", xray ? "text-accent-bright" : "text-muted")}>
            <Building2 className="size-4" /> {room}
          </span>
          <span className="flex gap-1.5">
            {[0, 1, 2, 3].map((n) => (
              <span key={n} className={cn("h-6 flex-1 rounded-md", xray ? "bg-cyan-300/15" : "bg-white/[0.07]")} />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
