"use client";

// "Care map" (custom): a transit-style route from each kind of team to its starting agent.
import { motion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";
import { agents } from "./agents-data";

const routes = [
  { team: "Medical groups", goal: "Draft encounter notes for review", start: "Start with AIScriber." },
  { team: "Care coordination and quality teams", goal: "Query connected clinical data", start: "Start with Aria." },
  { team: "Telehealth, home health, post-acute", goal: "Standardize wound documentation", start: "Start with the Wound Assessment Assistant." },
  { team: "Revenue cycle and billing", goal: "Organize denied-claim review", start: "Start with the Denial Management Agent." },
];

export function CareMap() {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <section id="get-started" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="Get started" title="Start with the workflow" accent="that matters most" />
      <ul className="mt-14 space-y-5">
        {routes.map((r, i) => {
          const agent = agents[i];
          const on = picked === i;
          const dim = picked !== null && !on;
          return (
            <li key={r.team} className={cn("transition-opacity duration-300", dim && "opacity-45")}>
              <a
                href="#healthcare-agents"
                onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(i)}
                onPointerLeave={() => setPicked(null)}
                onFocus={() => setPicked(i)}
                onBlur={() => setPicked(null)}
                onClick={() => window.dispatchEvent(new CustomEvent("hc:agent", { detail: i }))}
                className="grid items-center gap-3 rounded-3xl border border-white/12 bg-[#06161f]/80 p-5 transition-[border-color,box-shadow] md:grid-cols-[1.15fr_1fr_auto]"
                style={on ? { borderColor: agent.color, boxShadow: `0 0 46px ${agent.color}55` } : undefined}
              >
                <div>
                  <span className="block text-xs font-bold tracking-[0.16em] uppercase" style={{ color: agent.color }}>{r.team}</span>
                  <h3 className="mt-1.5 text-lg leading-snug font-extrabold sm:text-xl">{r.goal}</h3>
                </div>
                {/* The line draws itself on arrival, then a light keeps travelling along it. */}
                <svg aria-hidden viewBox="0 0 300 40" preserveAspectRatio="none" className="h-10 w-full max-md:hidden" fill="none">
                  <motion.path d="M6 20 H90 L120 8 H200 L230 20 H294" stroke={agent.color} strokeWidth={on ? 9 : 6} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: i * 0.18 }} />
                  <path d="M6 20 H90 L120 8 H200 L230 20 H294" pathLength={100} stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 92" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-i * 0.6}s`, animationDuration: on ? "1.1s" : "2.8s" }} />
                </svg>
                <span className="flex items-center gap-4 md:w-72">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border-4 border-[#031019] text-slate-950" style={{ background: agent.color, boxShadow: `0 0 0 3px ${agent.color}` }}>
                    <agent.icon aria-hidden className="size-6" />
                  </span>
                  <span className="font-bold">{r.start}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-amber-300/50 bg-amber-300/10 p-5 text-center leading-relaxed">
        <strong className="text-amber-300">Pilot guidance:</strong> Evaluate the chosen agent with representative, de-identified inputs and agreed review criteria before expanding use.
      </p>
    </section>
  );
}
