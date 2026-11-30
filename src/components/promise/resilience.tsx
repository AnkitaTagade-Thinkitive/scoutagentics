"use client";

// "Break it" simulation (custom, illustrative): what stops when one part fails under
// command-and-control versus agents coordinating through promises.
import { RotateCcw, Zap } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Mode = "command" | "promise";

const agents = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
  return { x: Number((150 + 100 * Math.cos(a)).toFixed(2)), y: Number((130 + 96 * Math.sin(a)).toFixed(2)) };
});
// Every agent keeps promises with its neighbours and with the one two places along.
const mesh = agents.flatMap((_, i) => [[i, (i + 1) % 6], [i, (i + 2) % 6]]);
const FAILED_AGENT = 1;

/** The automatic demo: each mode healthy, then broken. */
const script: { mode: Mode; broken: boolean }[] = [
  { mode: "command", broken: false },
  { mode: "command", broken: true },
  { mode: "promise", broken: false },
  { mode: "promise", broken: true },
];

export function Resilience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const [scene, setScene] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!inView || manual || reduceMotion) return;
    const timer = setTimeout(() => setScene((s) => (s + 1) % script.length), script[scene].broken ? 3600 : 2200);
    return () => clearTimeout(timer);
  }, [scene, inView, manual, reduceMotion]);

  const { mode, broken } = script[scene];
  const command = mode === "command";
  const choose = (next: number) => {
    setManual(true);
    setScene(next);
  };
  const stopped = (i: number) => broken && (command || i === FAILED_AGENT);
  const message = broken
    ? command ? "The central brain fails: every agent stops." : "One agent fails: the others keep coordinating."
    : command ? "A central brain forces every action." : "Independent agents coordinate through promises.";

  return (
    <div ref={ref} className="bg-ink/92 relative flex min-h-[30rem] flex-col overflow-hidden rounded-[2rem] border-2 p-5 transition-[border-color,box-shadow] duration-500" style={{ borderColor: broken && command ? "#f87171aa" : "#22d3ee66", boxShadow: broken && command ? "0 0 70px rgb(248 113 113 / 0.35)" : "0 0 60px rgb(34 211 238 / 0.2)" }}>
      <div className="grid grid-cols-2 gap-2">
        {(["command", "promise"] as const).map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => choose(m === "command" ? 0 : 2)} className={cn("cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors", mode === m ? "border-accent-bright bg-brand/50" : "text-muted border-white/12 hover:text-white")}>
            {m === "command" ? "Command-and-control" : "Promise Theory"}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 300 260" className="mx-auto w-full max-w-md flex-1" aria-hidden="true" fill="none">
        {command
          ? agents.map((a, i) => (
              <g key={i}>
                <path d={`M150 130L${a.x} ${a.y}`} stroke={broken ? "#475569" : "#22d3ee"} strokeOpacity={broken ? 0.4 : 0.55} strokeWidth="2.5" strokeDasharray={broken ? "4 8" : undefined} />
                {!broken && <path d={`M150 130L${a.x} ${a.y}`} pathLength={100} stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="14 86" className="animate-pulse-line motion-reduce:hidden" />}
              </g>
            ))
          : mesh.map(([from, to], i) => {
              const d = `M${agents[from].x} ${agents[from].y}L${agents[to].x} ${agents[to].y}`;
              const cut = stopped(from) || stopped(to);
              return (
                <g key={`${from}-${to}`}>
                  <path d={d} stroke={cut ? "#475569" : "#22d3ee"} strokeOpacity={cut ? 0.25 : 0.4} strokeWidth="2" />
                  {!cut && <path d={d} pathLength={100} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="12 88" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-(i % 7) * 0.37}s` }} />}
                </g>
              );
            })}
        {command && (
          <g className={broken ? "animate-jitter" : undefined}>
            <circle cx="150" cy="130" r="34" fill={broken ? "#3b0d16" : "#0c6983"} stroke={broken ? "#f87171" : "#73fdff"} strokeWidth="3" />
            <text x="150" y="127" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">Central</text>
            <text x="150" y="141" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">brain</text>
            {broken && <path d="M128 108l44 44M172 108l-44 44" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />}
          </g>
        )}
        {agents.map((a, i) => {
          const off = stopped(i);
          return (
            <g key={i}>
              {!off && broken && <circle cx={a.x} cy={a.y} r="26" stroke="#73fdff" strokeWidth="2" className="animate-flicker" />}
              <circle cx={a.x} cy={a.y} r="19" fill={off ? "#1f2937" : "#09222e"} stroke={off ? (command ? "#64748b" : "#f87171") : "#73fdff"} strokeWidth="3" className="transition-all duration-500" />
              <text x={a.x} y={a.y + 4.5} textAnchor="middle" fill={off ? "#94a3b8" : "#f0f9ff"} fontSize="13" fontWeight="800">{off && !command ? "✕" : `A${i + 1}`}</text>
            </g>
          );
        })}
      </svg>

      <p role="status" className={cn("text-center font-bold", broken && command ? "text-red-300" : "text-accent-bright")}>{message}</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => choose(broken ? scene - 1 : scene + 1)} className={cn("flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold", broken ? "border border-white/20 hover:bg-white/10" : "bg-risk text-ink shadow-[0_0_28px_rgb(248_113_113/0.6)]")}>
          {broken ? <RotateCcw aria-hidden className="size-4" /> : <Zap aria-hidden className="size-4" />}
          {broken ? "Repair" : command ? "Fail the central brain" : "Fail one agent"}
        </button>
        <span className="text-muted text-xs">Illustrative simulation</span>
      </div>
    </div>
  );
}
