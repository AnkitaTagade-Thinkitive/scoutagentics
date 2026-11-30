"use client";

// The integrity question, the AWS flow and "privacy rings" (custom): four rings, one per
// privacy topic, turn into line as the visitor scrolls until the lock opens.
import { ArrowRight, AudioLines, BrainCircuit, FileText, LockKeyhole, LockKeyholeOpen, SearchCheck, Wifi } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { DEMO_URL } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

export function IntegrityQuestion() {
  return (
    <section id="healthcare-assess" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      <Reveal>
        <div className="overflow-hidden rounded-[2.5rem] border border-cyan-300/30 bg-[radial-gradient(ellipse_at_80%_20%,#0c6983,#06161f_65%)] p-7 text-center sm:p-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Assess before you adopt</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-3xl sm:text-[2.75rem] leading-[1.1] font-extrabold tracking-tight text-balance">
            Can you evaluate <span className={gradientText}>output integrity</span>, not just agent availability?
          </h2>
          {/* A green light says an agent is running; it says nothing about what it produced. */}
          <div aria-hidden className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/15 bg-black/30 p-6">
              <Wifi className="mx-auto size-12 text-emerald-300" />
              <p className="mt-3 flex items-center justify-center gap-2 text-xl font-extrabold">
                <span className="size-3 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" /> Agent online
              </p>
            </div>
            <div className="relative overflow-hidden rounded-3xl border-2 border-amber-300/70 bg-black/30 p-6 shadow-[0_0_50px_rgb(251_191_36/0.25)]">
              <SearchCheck className="mx-auto size-12 text-amber-300" />
              <p className="mt-3 text-xl font-extrabold">Output integrity?</p>
              <motion.span className="absolute inset-y-0 w-1 bg-amber-300 shadow-[0_0_22px_#fcd34d] motion-reduce:hidden" initial={{ left: "0%" }} animate={{ left: ["0%", "99%", "0%"] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }} />
            </div>
          </div>
          <p className="text-soft mt-8 text-lg">Scout recommends exploring governance and output assessment during a demonstration.</p>
          <a href={DEMO_URL} className="from-sky-cta to-cyan-cta mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-7 py-3.5 font-semibold shadow-[0_0_36px_rgb(14_165_233/0.55)] transition hover:-translate-y-0.5">
            See it in a demo <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

const flow = [
  { label: "AWS Transcribe Medical", note: "Transcripts", icon: AudioLines },
  { label: "AIScriber", note: "Built around Amazon Bedrock", icon: BrainCircuit },
  { label: "Draft note", note: "For clinician review", icon: FileText },
];

export function AwsAlignment() {
  return (
    <section id="securityapp" aria-label="AWS alignment and privacy and security" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <Reveal>
          <p className="text-sm font-bold tracking-[0.25em] text-amber-300 uppercase">AWS</p>
          <h2 className="mt-3 text-3xl sm:text-[2.75rem] leading-tight font-extrabold tracking-tight text-balance">
            Align healthcare AI with your <span className={gradientText}>AWS environment</span>
          </h2>
          <div className="text-body mx-auto mt-6 max-w-3xl space-y-3 leading-relaxed sm:text-lg">
            <p>Scout offers AIScriber built around Amazon Bedrock for AWS-based organizations.</p>
            <p>Customers start with a defined workflow and confirm data connections, access requirements, and deployment architecture.</p>
            <p>AIScriber can work from transcripts produced by AWS Transcribe Medical.</p>
          </div>
        </Reveal>
        <ol className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row">
          {flow.map((f, i) => (
            <li key={f.label} className="flex flex-col items-center gap-2 md:flex-row">
              <Reveal delay={i * 0.25}>
                <div className="glass flex w-64 flex-col items-center rounded-3xl p-6">
                  <span className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-600 text-slate-950 shadow-[0_0_34px_rgb(251_191_36/0.5)]">
                    <f.icon aria-hidden className="size-8" />
                  </span>
                  <p className="mt-4 text-lg leading-tight font-extrabold">{f.label}</p>
                  <p className="text-muted mt-1 text-sm">{f.note}</p>
                </div>
              </Reveal>
              {i < flow.length - 1 && (
                <svg aria-hidden viewBox="0 0 80 20" className="h-5 w-20 max-md:rotate-90 max-md:my-6" fill="none">
                  <path d="M0 10 H80" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="3" />
                  <path d="M0 10 H80" pathLength={100} stroke="#fde68a" strokeWidth="5" strokeLinecap="round" strokeDasharray="20 80" className="animate-pulse-line" />
                </svg>
              )}
            </li>
          ))}
        </ol>
        <p className="text-muted mt-6 text-xs">Simplified illustration. Your data connections and architecture are confirmed during planning.</p>
      </div>
      <PrivacyRings />
    </section>
  );
}

const topics = [
  { name: "Protected health information", color: "#73fdff" },
  { name: "Access controls", color: "#38bdf8" },
  { name: "Data retention", color: "#818cf8" },
  { name: "Review responsibilities", color: "#34d399" },
];

/** Outer ring first. Each starts turned away and ends with its notch at the top. */
const rings = [
  { radius: 150, start: 215 },
  { radius: 122, start: -160 },
  { radius: 94, start: 125 },
  { radius: 66, start: -250 },
];

function Ring({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const { radius, start } = rings[index];
  // Rings settle one after another across the scroll.
  const rotate = useTransform(progress, [index * 0.18, index * 0.18 + 0.4], [start, 0]);
  const length = 2 * Math.PI * radius;
  return (
    <motion.g style={{ rotate, transformBox: "view-box", originX: "170px", originY: "170px" }}>
      <circle cx="170" cy="170" r={radius} stroke={topics[index].color} strokeWidth="18" strokeOpacity="0.85" strokeDasharray={`${(length - 30).toFixed(2)} 30`} strokeDashoffset={(-length / 4 - 15).toFixed(2)} transform="rotate(-180 170 170)" />
      <circle cx="170" cy="170" r={radius} stroke="#031019" strokeWidth="6" strokeDasharray="2 10" />
    </motion.g>
  );
}

function PrivacyRings() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const still = useTransform(scrollYProgress, () => 1);
  const progress = reduceMotion ? still : smooth;
  const [aligned, setAligned] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => setAligned(rings.filter((_, i) => v >= i * 0.18 + 0.4).length));
  const count = reduceMotion ? rings.length : aligned;
  const open = count === rings.length;

  return (
    <div ref={ref} className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-md">
        <div aria-hidden className={cn("absolute inset-[10%] rounded-full blur-3xl transition-colors duration-700", open ? "bg-emerald-400/35" : "bg-cyan-400/20")} />
        <svg aria-hidden viewBox="0 0 340 340" className="relative size-full" fill="none">
          {rings.map((_, i) => (
            <Ring key={i} index={i} progress={progress} />
          ))}
        </svg>
        <span aria-hidden className={cn("absolute top-1/2 left-1/2 grid size-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-slate-950 transition-colors duration-500", open ? "bg-emerald-300 shadow-[0_0_60px_#6ee7b7]" : "bg-cyan-200 shadow-[0_0_30px_#22d3ee]")}>
          {open ? <LockKeyholeOpen className="size-1/2" /> : <LockKeyhole className="size-1/2" />}
        </span>
      </div>
      <div>
        <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Privacy and security</p>
        <h2 className="mt-3 text-3xl sm:text-[2.75rem] leading-tight font-extrabold tracking-tight text-balance">
          Plan for privacy, <span className={gradientText}>security, and compliance</span>
        </h2>
        <p className="text-body mt-5 leading-relaxed sm:text-lg">Deployment requires attention to protected health information, access controls, data retention, and review responsibilities.</p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {topics.map((t, i) => (
            <li key={t.name} className="flex items-center gap-3 rounded-xl border-2 p-3 text-sm font-bold transition-all duration-500" style={{ borderColor: i < count ? t.color : "rgb(255 255 255 / 0.12)", background: i < count ? `${t.color}1a` : "transparent" }}>
              <span aria-hidden className="size-3.5 shrink-0 rounded-full" style={{ background: t.color }} />
              {t.name}
            </li>
          ))}
        </ul>
        <p className="text-soft mt-5 leading-relaxed">Scout&apos;s security team helps evaluate controls, HIPAA requirements, hosting, and business associate agreement needs.</p>
        <p className="text-muted mt-4 text-xs">The rings illustrate four topics to plan for. They do not show a completed security or compliance check.</p>
      </div>
    </div>
  );
}
