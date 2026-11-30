// Small animated illustration for each AI risk card (decorative): quiet grey-white shapes,
// with one cyan detail that points at the problem.
const dots = [
  [20, 30], [58, 18], [96, 42], [40, 62], [82, 78], [130, 22], [150, 66], [118, 60], [172, 36], [24, 90], [62, 94], [140, 94],
];
const heights = [38, 74, 22, 90, 48, 66, 30, 82, 54];

export function RiskVisual({ kind }: { kind: number }) {
  return (
    <div aria-hidden="true" className="relative h-28 w-full overflow-hidden sm:h-36">
      {/* 0: agent sprawl, with one agent nobody is tracking */}
      {kind === 0 && (
        <svg viewBox="0 0 192 112" className="size-full">
          {dots.map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={dots[(i + 5) % dots.length][0]} y2={dots[(i + 5) % dots.length][1]} stroke="#cbd5e1" strokeOpacity="0.18" strokeWidth="0.7" />
          ))}
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.5 + (i % 3) * 0.7} className={`animate-flicker ${i === 7 ? "fill-accent" : "fill-slate-400"}`} style={{ animationDelay: `${-i * 0.35}s` }} />
          ))}
        </svg>
      )}
      {/* 1: inconsistent decisions, one far from the rest */}
      {kind === 1 && (
        <div className="flex h-full items-end justify-center gap-2.5">
          {heights.map((h, i) => (
            <span key={i} className={`animate-bars w-3 origin-bottom rounded-sm ${i === 3 ? "bg-accent" : "bg-white/18"}`} style={{ height: `${h}%`, animationDelay: `${-i * 0.43}s`, animationDuration: `${0.9 + (i % 4) * 0.3}s` }} />
          ))}
        </div>
      )}
      {/* 2: hallucinations, a made-up passage among lines of text */}
      {kind === 2 && (
        <div className="flex h-full flex-col justify-center gap-3.5 px-4">
          {[88, 64, 96, 52].map((w, i) => (
            <span key={i} className="animate-flicker relative h-2 rounded-full bg-white/15" style={{ width: `${w}%`, animationDelay: `${-i * 0.6}s` }}>
              {i === 2 && <span className="bg-accent absolute inset-y-0 left-[38%] w-[30%] rounded-full" />}
            </span>
          ))}
        </div>
      )}
      {/* 3: compliance and security */}
      {kind === 3 && (
        <div className="relative grid h-full place-items-center">
          <span className="absolute size-28 rounded-full border border-white/8" />
          <span className="border-accent/70 absolute size-12 animate-ping rounded-full border-2 motion-reduce:hidden" />
          <span className="absolute size-20 rounded-full border border-dashed border-white/25" />
          <span className="border-accent text-accent grid size-12 place-items-center rounded-full border text-xl font-semibold">!</span>
        </div>
      )}
      {/* 4: limited visibility, only a little of the activity can be seen */}
      {kind === 4 && (
        <div className="grid h-full grid-cols-12 content-center gap-2 px-3">
          {Array.from({ length: 48 }, (_, i) => (
            <span key={i} className={`animate-flicker aspect-square rounded-[3px] ${i === 18 || i === 31 ? "bg-accent" : (i * 7) % 5 === 0 ? "bg-white/22" : "bg-white/7"}`} style={{ animationDelay: `${-((i * 7) % 24) / 10}s` }} />
          ))}
        </div>
      )}
    </div>
  );
}
