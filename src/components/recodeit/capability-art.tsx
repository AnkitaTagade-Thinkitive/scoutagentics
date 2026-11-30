// A small live drawing for each capability (decorative).
import { Bug, Database } from "lucide-react";
import { cn } from "@/lib/utils";

const frame = "relative h-48 overflow-hidden rounded-2xl border border-cyan-300/25 bg-black/35";

export function CapabilityArt({ index }: { index: number }) {
  if (index === 0) {
    // A program and the things it touches.
    const nodes = [[40, 30], [160, 26], [176, 108], [100, 124], [24, 100]];
    return (
      <div aria-hidden className={frame}>
        <svg viewBox="0 0 200 150" className="size-full" fill="none">
          {nodes.map(([x, y], i) => (
            <g key={i}>
              <path d={`M100 70 L${x} ${y}`} stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="2" />
              <path d={`M100 70 L${x} ${y}`} pathLength={100} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="14 86" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-i * 0.5}s` }} />
              {i % 2 ? <ellipse cx={x} cy={y} rx="15" ry="11" fill="#0c6983" stroke="#73fdff" strokeWidth="2" /> : <rect x={x - 15} y={y - 11} width="30" height="22" rx="4" fill="#0c6983" stroke="#73fdff" strokeWidth="2" />}
            </g>
          ))}
          <circle cx="100" cy="70" r="20" fill="#fcd34d" />
          <path d="M92 64 H108 M92 70 H108 M92 76 H102" stroke="#06161f" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div aria-hidden className={cn(frame, "flex items-center justify-center gap-3")}>
        <span className="rounded-xl border-2 border-amber-300 bg-amber-300/15 px-3 py-2 font-mono text-sm font-black text-amber-300">COBOL</span>
        <svg viewBox="0 0 40 80" className="h-20 w-9" fill="none" strokeWidth="2.5">
          {[40, 12, 68].map((y, i) => (
            <path key={y} d={`M0 40 C20 40 18 ${y} 40 ${y}`} pathLength={100} stroke="#73fdff" strokeDasharray="30 20" className="animate-pulse-line" style={{ animationDelay: `${-i * 0.4}s` }} />
          ))}
        </svg>
        <span className="flex flex-col gap-2 font-mono text-sm font-black">
          {["Java", "COBOL ↑", "C++"].map((to) => (
            <span key={to} className="rounded-lg border border-cyan-300/70 bg-cyan-400/15 px-3 py-1.5 text-center">{to}</span>
          ))}
        </span>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div aria-hidden className={cn(frame, "flex items-end gap-1.5 p-4")}>
        {Array.from({ length: 14 }, (_, n) => (
          <span key={n} className={cn("animate-bars h-full flex-1 origin-bottom rounded-t", n === 9 ? "bg-amber-300 shadow-[0_0_16px_#fcd34d]" : "bg-gradient-to-t from-cyan-700 to-cyan-300")} style={{ animationDelay: `${-((n * 5) % 9) * 0.19}s`, maxHeight: `${40 + ((n * 37) % 60)}%` }} />
        ))}
      </div>
    );
  }
  if (index === 3) {
    return (
      <div aria-hidden className={cn(frame, "p-4 font-mono text-[11px] leading-7")}>
        {["PERFORM CALC-TAX", "MOVE GROSS TO WS-PAY", "CALL 'TAXRTN'", "DISPLAY WS-PAY", "STOP RUN."].map((line, i) => (
          <p key={line} className="flex gap-3 whitespace-nowrap">
            <span className="text-white/35">{i + 1}</span>
            {line}
          </p>
        ))}
        {/* The debugger steps down the lines. */}
        <span className="absolute inset-x-2 top-4 h-7 rounded-md border border-amber-300 bg-amber-300/15 motion-safe:animate-[rc-step_5s_steps(1)_infinite]" />
        <Bug className="absolute right-3 bottom-3 size-8 text-amber-300" />
        <style>{`@keyframes rc-step { 0% { translate: 0 0 } 20% { translate: 0 1.75rem } 40% { translate: 0 3.5rem } 60% { translate: 0 5.25rem } 80% { translate: 0 7rem } }`}</style>
      </div>
    );
  }
  return (
    <div aria-hidden className={cn(frame, "flex items-center justify-between px-5")}>
      <Database className="size-14 text-amber-300" strokeWidth={1.5} />
      <svg viewBox="0 0 80 60" className="h-24 flex-1 px-2" fill="none" strokeLinecap="round">
        {[12, 30, 48].map((y, i) => (
          <g key={y}>
            <path d={`M0 30 C30 30 20 ${y} 40 ${y} S50 30 80 30`} stroke="#0e5a72" strokeWidth="5" />
            <path d={`M0 30 C30 30 20 ${y} 40 ${y} S50 30 80 30`} pathLength={100} stroke="#73fdff" strokeWidth="3" strokeDasharray="12 38" className="animate-pulse-line" style={{ animationDelay: `${-i * 0.6}s` }} />
          </g>
        ))}
      </svg>
      <Database className="text-accent-bright size-14" strokeWidth={1.5} />
    </div>
  );
}
