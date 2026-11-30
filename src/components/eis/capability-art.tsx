// A small live illustration for each core capability (decorative).
const pulse = "animate-pulse-line motion-reduce:hidden";
const scattered = [[20, 18], [34, 70], [18, 96], [58, 36], [66, 92], [46, 108]];

export function CapabilityArt({ kind }: { kind: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 120" className="h-full w-full" fill="none">
      {/* 0: many events grouped into one incident */}
      {kind === 0 && (
        <>
          {scattered.map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y}Q150 ${y} 236 60`} stroke="#22d3ee" strokeOpacity="0.3" />
              <path d={`M${x} ${y}Q150 ${y} 236 60`} pathLength={100} stroke="#e6ffff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 90" className={pulse} style={{ animationDelay: `${-i * 0.43}s` }} />
              <circle cx={x} cy={y} r="5" fill="#f87171" className="animate-flicker" style={{ animationDelay: `${-i * 0.4}s` }} />
            </g>
          ))}
          <circle cx="250" cy="60" r="20" fill="#0c6983" stroke="#73fdff" strokeWidth="3" />
          <circle cx="250" cy="60" r="7" fill="#73fdff" />
        </>
      )}
      {/* 1: four layers in a single view */}
      {kind === 1 &&
        [0, 1, 2, 3].map((i) => (
          <g key={i} className="animate-float" style={{ animationDelay: `${-i * 1.5}s` }}>
            <path d={`M150 ${14 + i * 22}L236 ${36 + i * 22}L150 ${58 + i * 22}L64 ${36 + i * 22}Z`} fill="#0c6983" fillOpacity={0.45} stroke="#73fdff" strokeOpacity={0.9 - i * 0.14} strokeWidth="2" />
          </g>
        ))}
      {/* 2: a forecast line crossing a threshold before the incident */}
      {kind === 2 && (
        <>
          <path d="M16 34H284" stroke="#f87171" strokeDasharray="5 6" strokeOpacity="0.7" />
          <path d="M16 96C48 88 60 102 88 90S128 98 156 80" stroke="#73fdff" strokeWidth="3" />
          <path d="M156 80C190 62 214 54 262 20" stroke="#fbbf24" strokeWidth="3" strokeDasharray="7 7" />
          <path d="M156 80C190 62 214 54 262 20" pathLength={100} stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 92" className={pulse} />
          <circle cx="238" cy="34" r="7" fill="#fbbf24" />
          <circle cx="238" cy="34" r="15" stroke="#fbbf24" className="animate-flicker" />
          <path d="M156 18V104" stroke="#fff" strokeOpacity="0.25" />
        </>
      )}
      {/* 3: tracing a dependency graph back to the root cause */}
      {kind === 3 && (
        <>
          {["M150 20L84 60", "M150 20L216 60", "M84 60L50 102", "M84 60L120 102", "M216 60L250 102"].map((d, i) => (
            <path key={d} d={d} stroke={i === 3 || i === 0 ? "#f87171" : "#22d3ee"} strokeOpacity={i === 3 || i === 0 ? 1 : 0.35} strokeWidth="2.5" />
          ))}
          <path d="M150 20L84 60L120 102" pathLength={100} stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="12 88" className={pulse} />
          {[[150, 20], [216, 60], [50, 102], [250, 102], [84, 60]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#09222e" stroke="#73fdff" strokeWidth="2.5" />)}
          <circle cx="120" cy="102" r="11" fill="#f87171" />
          <circle cx="120" cy="102" r="18" stroke="#f87171" strokeWidth="2" className="animate-flicker" />
        </>
      )}
      {/* 4: noise filtered, one alert routed to the right team */}
      {kind === 4 && (
        <>
          {[16, 36, 56, 76, 96].map((y, i) => <rect key={y} x="14" y={y} width="62" height="10" rx="5" fill="#94a3b8" className="animate-flicker" opacity="0.7" style={{ animationDelay: `${-i * 0.5}s` }} />)}
          <path d="M96 12L158 52V104L136 90V52Z" transform="translate(-4 0)" fill="#0c6983" stroke="#73fdff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M158 62H236" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="3" />
          <path d="M158 62H236" pathLength={100} stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="24 76" className={pulse} />
          <circle cx="260" cy="62" r="22" fill="#0c6983" stroke="#73fdff" strokeWidth="3" />
          <circle cx="260" cy="55" r="7" fill="#f0f9ff" />
          <path d="M247 75c2-12 24-12 26 0" fill="#f0f9ff" />
        </>
      )}
      {/* 5: a technical event rippling out to business services */}
      {kind === 5 && (
        <>
          <circle cx="70" cy="60" r="12" fill="#f87171" />
          {[24, 40, 56].map((r, i) => <circle key={r} cx="70" cy="60" r={r} stroke="#f87171" strokeWidth="1.5" strokeOpacity={0.8 - i * 0.2} className="animate-flicker" style={{ animationDelay: `${-i * 0.35}s` }} />)}
          {[22, 60, 98].map((y, i) => (
            <g key={y}>
              <path d={`M84 60C130 60 130 ${y} 186 ${y}`} stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="2" />
              <path d={`M84 60C130 60 130 ${y} 186 ${y}`} pathLength={100} stroke="#73fdff" strokeWidth="4" strokeLinecap="round" strokeDasharray="14 86" className={pulse} style={{ animationDelay: `${-i * 0.7}s` }} />
              <rect x="188" y={y - 13} width="96" height="26" rx="9" fill="#09222e" stroke="#73fdff" strokeWidth="2" />
              <rect x="200" y={y - 4} width={[66, 48, 58][i]} height="8" rx="4" fill="#73fdff" fillOpacity="0.8" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
