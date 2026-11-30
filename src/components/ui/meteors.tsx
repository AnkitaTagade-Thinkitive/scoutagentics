// Adapted from Aceternity UI "meteors": cyan, with fixed timing so server and browser match.
export function Meteors({ count = 22 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="animate-meteor before:from-accent-bright absolute -top-10 size-1 rounded-full bg-white opacity-0 shadow-[0_0_8px_2px_#22d3ee] before:absolute before:top-1/2 before:left-0 before:h-px before:w-24 before:-translate-y-1/2 before:bg-linear-to-r before:to-transparent before:content-['']"
          style={{
            left: `${(i * 47) % 130}%`,
            animationDelay: `${((i * 13) % 50) / 10}s`,
            animationDuration: `${4 + ((i * 7) % 5)}s`,
          }}
        />
      ))}
    </div>
  );
}
