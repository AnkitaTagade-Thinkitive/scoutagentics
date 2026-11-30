"use client";

// Custom scroll story: scattered, ungoverned agents snap into one governed studio.
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";

const fixes = [
  { title: "One place to build", text: "Every agent lives in one governed studio — shared, reusable, and visible. No more shadow agents." },
  { title: "Low-code, for every skill level", text: "No code required — business users and engineers build side by side, and ideas ship in days, not quarters." },
  { title: "Governed from the first line", text: "Guardrails, traceability, and an owner are attached before an agent ever runs." },
];

const round = (n: number) => Number(n.toFixed(2));
/** Stable pseudo-random value in [0, 1) so server and browser agree. */
const noise = (n: number) => ((n * 2654435761) % 1000) / 1000;

const rings = [
  { count: 8, radius: 92 },
  { count: 12, radius: 150 },
  { count: 18, radius: 208 },
];

const nodes = rings.flatMap((ring, r) =>
  Array.from({ length: ring.count }, (_, i) => {
    const angle = (i / ring.count) * Math.PI * 2 + r * 0.35;
    const seed = r * 40 + i + 1;
    return {
      key: `${r}-${i}`,
      fromX: round(10 + noise(seed * 3) * 480),
      fromY: round(10 + noise(seed * 7 + 5) * 480),
      toX: round(250 + Math.cos(angle) * ring.radius),
      toY: round(250 + Math.sin(angle) * ring.radius),
      size: r === 0 ? 10 : r === 1 ? 8 : 6,
      delay: noise(seed * 11) * 1.6,
    };
  }),
);

export function ChaosToOrder() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const order = useTransform(smooth, [0.08, 0.78], [0, 1]);
  const [lit, setLit] = useState(0);

  useMotionValueEvent(order, "change", (v) => setLit(v > 0.92 ? 3 : v > 0.55 ? 2 : v > 0.2 ? 1 : 0));

  // Reduced motion: show the finished, governed state.
  const settled = useRef(false);
  useEffect(() => {
    if (!settled.current && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settled.current = true;
      order.set(1);
    }
  }, [order]);

  return (
    <section ref={ref} className="relative pin:h-[300vh]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 pin:sticky pin:top-0 pin:min-h-dvh pin:pt-24 pin:pb-6">
        <div>
          <p className="text-accent mb-4 text-sm font-semibold tracking-[0.25em] uppercase">The fix</p>
          <h2 className="text-3xl sm:text-[2.75rem] short:text-3xl leading-[1.08] font-extrabold tracking-tight">
            One safe studio.
            <br />
            <span className={gradientText}>Built for everyone.</span>
          </h2>
          <p className="text-body mt-5 max-w-xl text-lg leading-relaxed short:mt-3 short:text-[15px]">
            Agent Studio replaces the free-for-all with a single, guided place to build — where governance is the default,
            not an afterthought.
          </p>
          <ul className="mt-8 space-y-3 short:mt-4 short:space-y-2">
            {fixes.map((f, i) => (
              <li
                key={f.title}
                className={cn(
                  "rounded-2xl border p-5 transition-all duration-500 short:px-4 short:py-2.5",
                  lit > i
                    ? "border-accent/60 bg-brand/30 shadow-[0_0_36px_rgb(34_211_238/0.25)] lg:translate-x-3"
                    : "bg-navy-2/60 border-white/10",
                )}
              >
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="text-body mt-1 text-[15px] leading-relaxed short:text-[13px] short:leading-snug">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <Constellation order={order} governed={lit === 3} />
      </div>
    </section>
  );
}

function Constellation({ order, governed }: { order: MotionValue<number>; governed: boolean }) {
  const shield = useTransform(order, [0.65, 1], [0, 1]);
  const dash = useTransform(order, [0.65, 1], [1, 0]);

  return (
    <div className="relative mx-auto w-full max-w-[min(600px,72dvh)]">
      <svg
        data-governed={governed}
        viewBox="0 0 500 500"
        role="img"
        aria-label="Scattered agents organising into rings around one governed Agent Studio"
        className="aspect-square w-full data-[governed=true]:[&_.animate-jitter]:[animation-play-state:paused]"
      >
        {rings.map((r) => (
          <motion.circle key={r.radius} cx="250" cy="250" r={r.radius} fill="none" stroke="#22d3ee" strokeOpacity="0.25" style={{ opacity: shield }} />
        ))}
        {/* Governance boundary draws itself once the agents are in place. */}
        <motion.circle
          cx="250" cy="250" r="236" fill="none" stroke="#73fdff" strokeWidth="3" pathLength={1}
          strokeDasharray="1 1"
          style={{ strokeDashoffset: dash, opacity: shield }}
          className="drop-shadow-[0_0_10px_#22d3ee]"
        />
        {nodes.map(({ key, ...n }) => (
          <Node key={key} order={order} {...n} />
        ))}
        <circle cx="250" cy="250" r="52" fill="#06141e" stroke="#22d3ee" strokeWidth="2" className="drop-shadow-[0_0_24px_#22d3ee]" />
        <text x="250" y="246" textAnchor="middle" fill="#f0f9ff" fontSize="15" fontWeight="700">Agent</text>
        <text x="250" y="266" textAnchor="middle" fill="#73fdff" fontSize="15" fontWeight="700">Studio</text>
      </svg>
      <p
        aria-hidden
        className={cn(
          "mx-auto mt-2 w-fit rounded-full border px-5 py-1.5 text-sm font-semibold transition-colors duration-500",
          governed ? "border-accent bg-accent/15 text-accent-bright" : "border-risk/50 bg-risk/10 text-red-300",
        )}
      >
        {governed ? "Governed by default" : "Agent sprawl"}
      </p>
    </div>
  );
}

function Node({
  order,
  fromX,
  fromY,
  toX,
  toY,
  size,
  delay,
}: {
  order: MotionValue<number>;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  size: number;
  delay: number;
}) {
  const x = useTransform(order, [0, 1], [fromX, toX]);
  const y = useTransform(order, [0, 1], [fromY, toY]);
  const color = useTransform(order, [0.35, 0.8], ["#f87171", "#73fdff"]);
  const link = useTransform(order, [0.55, 0.9], [0, 0.3]);

  return (
    <g>
      <motion.line x1={250} y1={250} x2={x} y2={y} stroke="#22d3ee" style={{ opacity: link }} />
      <g className="animate-jitter" style={{ animationDelay: `-${delay.toFixed(2)}s` }}>
        <motion.circle cx={x} cy={y} r={size} fill={color} />
        <motion.circle cx={x} cy={y} r={size * 2} fill={color} opacity={0.16} />
      </g>
    </g>
  );
}
