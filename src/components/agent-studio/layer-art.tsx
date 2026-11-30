// Face artwork for each layer of the 3D agent assembly (decorative).
const pulse = "animate-pulse-line motion-reduce:hidden";

export function LayerArt({ layer }: { layer: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="size-full" fill="none">
      {/* Design: a blueprint of the agent's role */}
      {layer === 0 && (
        <>
          <path d="M40 0V200M80 0V200M120 0V200M160 0V200M0 40H200M0 80H200M0 120H200M0 160H200" stroke="#73fdff" strokeOpacity="0.18" />
          <rect x="32" y="38" width="136" height="124" rx="14" stroke="#73fdff" strokeWidth="3" strokeDasharray="9 7" />
          <circle cx="68" cy="78" r="18" fill="#73fdff" />
          <path d="M98 70h50M98 88h32M52 118h96M52 138h66" stroke="#f0f9ff" strokeWidth="8" strokeLinecap="round" />
        </>
      )}
      {/* Build: modular blocks wired into a workflow */}
      {layer === 1 && (
        <>
          {["M62 62H138V138", "M62 62V138H138"].map((d) => (
            <g key={d}>
              <path d={d} stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="4" />
              <path d={d} pathLength={100} stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 88" className={pulse} />
            </g>
          ))}
          {[[34, 34], [110, 34], [34, 110], [110, 110]].map(([x, y], i) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="56" height="56" rx="12" fill="#0c6983" stroke="#73fdff" strokeWidth="3" />
              <rect x={x + 14} y={y + 18} width="28" height="7" rx="3.5" fill="#73fdff" />
              <rect x={x + 14} y={y + 32} width={i % 2 ? 28 : 19} height="7" rx="3.5" fill="#f0f9ff" fillOpacity="0.7" />
            </g>
          ))}
        </>
      )}
      {/* Deploy: connections out to tools and data */}
      {layer === 2 && (
        <>
          {[[30, 30], [170, 30], [30, 170], [170, 170], [100, 22], [100, 178], [22, 100], [178, 100]].map(([x, y], i) => (
            <g key={`${x}-${y}`}>
              <path d={`M100 100L${x} ${y}`} stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="3" />
              <path d={`M100 100L${x} ${y}`} pathLength={100} stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="14 86" className={pulse} style={{ animationDelay: `${-i * 0.32}s` }} />
              <circle cx={x} cy={y} r="12" fill="#06141e" stroke="#73fdff" strokeWidth="3" />
            </g>
          ))}
          <circle cx="100" cy="100" r="34" fill="#0c6983" stroke="#73fdff" strokeWidth="4" />
          <path d="M100 118V84M85 98l15-15 15 15" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {/* Govern: policy rings around a shield */}
      {layer === 3 && (
        <>
          <circle cx="100" cy="100" r="86" stroke="#73fdff" strokeWidth="3" strokeDasharray="38 12" className="animate-orbit-fast origin-center" />
          <circle cx="100" cy="100" r="68" stroke="#73fdff" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="3 10" className="animate-orbit-fast origin-center [animation-direction:reverse]" />
          <path d="M100 50l42 16v31c0 27-17 45-42 54-25-9-42-27-42-54V66z" fill="#0c6983" stroke="#73fdff" strokeWidth="4" />
          <path d="M81 99l14 14 26-28" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}
