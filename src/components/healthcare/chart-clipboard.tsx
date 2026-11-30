"use client";

// "Chart clipboard" (custom): one giant clipboard with a tab per agent. Choosing a tab flips
// a fresh sheet down from the clip. All four sheets are in the page; only one shows.
import { ShieldCheck } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { AgentDemo } from "./agent-demos";
import { agents } from "./agents-data";

export function ChartClipboard() {
  const [active, setActive] = useState(0);
  /** Changes each time a sheet is chosen, so its example plays again. */
  const [turn, setTurn] = useState(0);
  const boardRef = useRef<HTMLDivElement>(null);
  // Examples wait until the clipboard is on screen, so they are not over before anyone looks.
  const seen = useInView(boardRef, { once: true, amount: 0.15 });

  const show = (i: number) => {
    setActive(i);
    setTurn((t) => t + 1);
  };

  useEffect(() => {
    const open = (e: Event) => {
      setActive((e as CustomEvent<number>).detail);
      setTurn((t) => t + 1);
    };
    window.addEventListener("hc:agent", open);
    return () => window.removeEventListener("hc:agent", open);
  }, []);

  return (
    <section id="healthcare-agents" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Reveal>
        <div className="text-center">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">The Suite</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-3xl sm:text-[2.75rem] leading-[1.08] font-extrabold tracking-tight text-balance">
            Four purpose-built <span className={gradientText}>AI agents</span> for healthcare teams
          </h2>
        </div>
      </Reveal>

      <div role="group" aria-label="Choose an agent" className="mt-12 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3 lg:px-8">
        {agents.map((a, i) => {
          const on = active === i;
          return (
            <button key={a.id} type="button" aria-pressed={on} onClick={() => show(i)} className={cn("relative z-10 flex cursor-pointer items-center justify-center gap-2.5 rounded-t-2xl border-2 border-b-0 px-3 py-4 text-sm font-extrabold transition-all lg:text-base", on ? "text-slate-950 lg:-translate-y-2" : "bg-[#0a2431] hover:-translate-y-1")} style={on ? { background: a.color, borderColor: a.color, boxShadow: `0 -10px 36px ${a.color}77` } : { borderColor: `${a.color}77` }}>
              <a.icon aria-hidden className="size-5 shrink-0" />
              <span className="leading-tight">{a.name}</span>
            </button>
          );
        })}
      </div>

      {/* The board, its metal clip and the sheet. */}
      <div ref={boardRef} className="relative rounded-[2rem] border-2 p-3 transition-[border-color,box-shadow] duration-500 sm:p-5" style={{ borderColor: agents[active].color, background: "linear-gradient(160deg,#14394a,#07161f)", boxShadow: `0 40px 100px rgb(0 0 0 / .5), 0 0 80px ${agents[active].color}33` }}>
        <div aria-hidden className="absolute -top-3 left-1/2 z-20 h-9 w-48 -translate-x-1/2 rounded-xl bg-[linear-gradient(#f1f5f9,#94a3b8_55%,#cbd5e1)] shadow-[0_8px_18px_rgb(0_0_0/0.5)]">
          <span className="mx-auto mt-2.5 block h-2 w-24 rounded-full bg-slate-600/60" />
        </div>
        <div className="grid pt-4 [perspective:2200px]">
          {agents.map((a, i) => {
            const on = active === i;
            return (
              <motion.article
                key={a.id}
                id={a.id}
                initial={false}
                animate={on ? { rotateX: 0, opacity: 1 } : { rotateX: -75, opacity: 0 }}
                transition={on ? { type: "spring", stiffness: 70, damping: 14, delay: 0.12 } : { duration: 0.25 }}
                className={cn("col-start-1 row-start-1 origin-top rounded-2xl border border-white/12 bg-[#061923] p-5 sm:p-8", !on && "invisible")}
              >
                <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
                  <div>
                    <p className="text-sm font-bold tracking-wide" style={{ color: a.color }}>{a.eyebrow}</p>
                    <h3 className="mt-2 text-2xl leading-tight font-extrabold sm:text-2xl">{a.name}</h3>
                    <p className="mt-3 text-lg leading-relaxed">{a.lead}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {[["Inputs", a.inputs], ["Outputs", a.outputs]].map(([label, text]) => (
                        <div key={label} className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                          <h4 className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: a.color }}>{label}</h4>
                          <p className="text-soft mt-2 text-sm leading-relaxed">{text}</p>
                        </div>
                      ))}
                    </div>
                    <h4 className="text-muted mt-6 text-xs font-bold tracking-[0.2em] uppercase">Capabilities</h4>
                    <ul className="mt-3 space-y-2">
                      {a.capabilities.map((c) => (
                        <li key={c} className="flex gap-3 text-sm leading-relaxed">
                          <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full" style={{ background: a.color, boxShadow: `0 0 10px ${a.color}` }} />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div>
                      {/* Mounted only while showing, so the example starts from the top. */}
                      {on && seen ? <AgentDemo key={turn} id={a.id} /> : <div className="h-72" />}
                      <p className="text-muted mt-2 text-center text-xs">Invented example for illustration. Not real patient or claim data.</p>
                    </div>
                    <div className="rounded-2xl border-2 border-emerald-300/50 bg-emerald-400/[0.08] p-4">
                      <h4 className="flex items-center gap-2 font-extrabold text-emerald-300">
                        <ShieldCheck aria-hidden className="size-5" /> Guardrails
                      </h4>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-emerald-300">
                        {a.guardrails.map((g) => (
                          <li key={g}>{g}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
