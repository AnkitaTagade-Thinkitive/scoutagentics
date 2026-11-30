"use client";

// A 0-100 ruler that follows the scroll, then three cards that unfold in 3D (custom).
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";

const cards = [
  { title: "Unified Metric", text: "Combines uptime, MTTR, incident frequency, and system performance into one easy-to-understand number that everyone can track." },
  { title: "Real-Time Updates", text: "Your RI² score updates continuously as your infrastructure changes, giving you instant visibility into reliability trends and anomalies." },
  { title: "Predictive Power", text: "AI-powered analysis predicts potential issues before they impact your RI², allowing you to take proactive action and maintain high reliability." },
];

export function WhatIsRpi() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading title="What is" accent="RI²?" description="The Reliability Intelligence Index (RI²) is a comprehensive score (0-100) that measures your infrastructure's reliability health by analyzing multiple factors in real-time." />
      <Ruler />
      <ul className="mt-16 grid gap-6 lg:grid-cols-3">
        {cards.map((c, i) => (
          <li key={c.title} className="[perspective:1200px]">
            <motion.article
              data-reveal
              initial={{ opacity: 0, rotateX: -75, y: 60 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: i * 0.22, type: "spring", stiffness: 60, damping: 13 }}
              className="beam-border bg-ink/92 relative h-full origin-top overflow-hidden rounded-[2rem] border border-white/12 shadow-[0_34px_80px_rgb(0_0_0/0.55),0_0_50px_rgb(34_211_238/0.15)]"
            >
              <div aria-hidden className="h-56 border-b border-white/10 bg-[radial-gradient(circle,rgb(12_105_131/0.65),transparent_72%)]">
                {i === 0 && <Unified />}
                {i === 1 && <LiveLine />}
                {i === 2 && <Forecast />}
              </div>
              <div className="p-8">
                <h3 className="text-xl font-extrabold tracking-tight">{c.title}</h3>
                <p className="text-body mt-3 leading-relaxed">{c.text}</p>
              </div>
            </motion.article>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Ruler() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 35%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const left = useTransform(progress, [0, 1], ["0%", "100%"]);
  const [value, setValue] = useState(0);
  useMotionValueEvent(progress, "change", (v) => setValue(Math.round(Math.max(0, Math.min(1, v)) * 100)));

  return (
    <div ref={ref} aria-hidden="true" className="mx-auto mt-16 max-w-5xl px-8 pt-24">
      <div className="relative h-5 rounded-full border border-white/15 bg-white/5">
        <motion.div className="from-brand via-accent to-accent-bright absolute inset-y-0 left-0 rounded-full bg-linear-to-r shadow-[0_0_30px_#22d3ee]" style={{ width: left }} />
        <motion.div className="absolute top-1/2 size-0" style={{ left }}>
          <span className="bg-accent-bright text-ink absolute -top-[5.5rem] left-0 -translate-x-1/2 rounded-2xl px-4 py-1.5 text-4xl font-black tabular-nums shadow-[0_0_40px_#22d3ee]">{value}</span>
          <span className="bg-accent-bright absolute -top-9 left-0 h-6 w-0.5 -translate-x-1/2" />
          <span className="border-accent-bright absolute -top-4 -left-4 size-8 rounded-full border-4 bg-white shadow-[0_0_26px_8px_#22d3ee]" />
        </motion.div>
      </div>
      <div className="mt-3 flex justify-between">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="text-muted flex w-0 flex-col items-center gap-1 text-xs font-bold tabular-nums">
            <span className="h-2 w-px bg-white/30" />
            <span className={i % 5 ? "max-sm:invisible" : ""}>{i * 10}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const inputs = [{ label: "Uptime", x: 62, y: 40 }, { label: "MTTR", x: 238, y: 40 }, { label: "Incidents", x: 62, y: 184 }, { label: "Performance", x: 238, y: 184 }];

/** Four measures streaming into one number. */
function Unified() {
  return (
    <svg viewBox="0 0 300 224" className="size-full" fill="none">
      {inputs.map((n, i) => (
        <g key={n.label}>
          <path d={`M${n.x} ${n.y}L150 112`} stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="2" />
          <path d={`M${n.x} ${n.y}L150 112`} pathLength={100} stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="14 86" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-i * 0.65}s` }} />
          <g className="animate-float" style={{ animationDelay: `${-i * 1.5}s` }}>
            <rect x={n.x - 44} y={n.y - 15} width="88" height="30" rx="15" fill="#09222e" stroke="#73fdff" strokeWidth="1.5" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#f0f9ff" fontSize="12" fontWeight="700">{n.label}</text>
          </g>
        </g>
      ))}
      <circle cx="150" cy="112" r="34" fill="#0c6983" stroke="#73fdff" strokeWidth="3" className="drop-shadow-[0_0_16px_#22d3ee]" />
      <circle cx="150" cy="112" r="46" stroke="#73fdff" strokeOpacity="0.6" strokeDasharray="5 9" strokeWidth="2" className="animate-orbit-fast origin-[150px_112px] [animation-duration:9s]" />
      <text x="150" y="119" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">RI²</text>
    </svg>
  );
}

// One period of the trace, repeated twice so it can scroll without a seam.
const wave = [0, -12, 6, -22, -4, 14, -8, 4, -30, -10, 8, -2];
const trace = Array.from({ length: wave.length * 2 + 1 }, (_, i) => `${i ? "L" : "M"}${i * 25} ${120 + wave[i % wave.length]}`).join("");

function LiveLine() {
  return (
    <svg viewBox="0 0 300 224" className="size-full overflow-hidden" fill="none">
      {[60, 100, 140, 180].map((y) => <path key={y} d={`M0 ${y}H300`} stroke="#fff" strokeOpacity="0.08" />)}
      <motion.g animate={{ x: [0, -300] }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }}>
        <path d={`${trace}V224H0Z`} fill="#22d3ee" fillOpacity="0.14" />
        <path d={trace} stroke="#73fdff" strokeWidth="3.5" strokeLinejoin="round" className="drop-shadow-[0_0_8px_#22d3ee]" />
      </motion.g>
      <path d="M262 28V200" stroke="#73fdff" strokeOpacity="0.6" strokeDasharray="4 5" />
      <circle cx="262" cy="34" r="6" fill="#34d399" className="animate-flicker" />
      <text x="250" y="39" textAnchor="end" fill="#6ee7b7" fontSize="13" fontWeight="800">LIVE</text>
    </svg>
  );
}

function Forecast() {
  return (
    <svg viewBox="0 0 300 224" className="size-full" fill="none">
      <path d="M0 168H300" stroke="#f87171" strokeDasharray="6 7" strokeOpacity="0.75" />
      <motion.path d="M150 96L286 56V196Z" fill="#fbbf24" fillOpacity="0.2" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 2.8, repeat: Infinity }} />
      <path d="M12 74C40 66 56 92 82 82S122 70 150 96" stroke="#73fdff" strokeWidth="3.5" />
      <path d="M150 96C186 124 222 150 286 180" stroke="#fbbf24" strokeWidth="3.5" strokeDasharray="8 8" />
      <path d="M150 96C186 124 222 150 286 180" pathLength={100} stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 92" className="animate-pulse-line motion-reduce:hidden" />
      <path d="M150 40V196" stroke="#fff" strokeOpacity="0.3" />
      <text x="150" y="30" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="700">NOW</text>
      <circle cx="256" cy="167" r="9" fill="#fbbf24" />
      <circle cx="256" cy="167" r="20" stroke="#fbbf24" strokeWidth="2" className="animate-flicker" />
    </svg>
  );
}
