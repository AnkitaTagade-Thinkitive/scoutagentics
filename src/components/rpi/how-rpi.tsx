"use client";

// Four glass spheres fill to each factor's weight and feed one RI² core (custom).
import { Activity, Clock, Gauge, ServerCrash, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { CountUp } from "@/components/ui/count-up";

const factors: { weight: number; title: string; text: string; icon: LucideIcon; liquid: string }[] = [
  { weight: 30, title: "System Uptime", text: "Availability across all services", icon: Activity, liquid: "#22d3ee" },
  { weight: 25, title: "MTTR", text: "Time to resolve incidents", icon: Clock, liquid: "#0ea5e9" },
  { weight: 25, title: "Incident Frequency", text: "Number of incidents per month", icon: ServerCrash, liquid: "#2dd4bf" },
  { weight: 20, title: "Performance", text: "Response times and errors", icon: Gauge, liquid: "#818cf8" },
];

const wavePath = "M0 12Q25 0 50 12T100 12T150 12T200 12V24H0Z";

function Sphere({ weight, liquid, delay }: { weight: number; liquid: string; delay: number }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-56">
      <div aria-hidden className="absolute inset-3 rounded-full blur-2xl" style={{ background: liquid, opacity: 0.28 }} />
      <div className="relative size-full overflow-hidden rounded-full border-[3px] border-white/25 bg-[#06141e] shadow-[inset_0_0_34px_rgb(255_255_255/0.14),0_20px_50px_rgb(0_0_0/0.5)]">
        {/* Liquid: its height is the factor's weight, with a rolling surface. */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0"
          initial={{ height: "0%" }}
          whileInView={{ height: `${weight}%` }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 2.2, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: `linear-gradient(${liquid}, #0c6983)` }}
        >
          {[{ speed: 3.4, opacity: 1, lift: "-top-5" }, { speed: 5.2, opacity: 0.45, lift: "-top-7" }].map((w) => (
            <motion.svg key={w.speed} viewBox="0 0 100 24" preserveAspectRatio="none" className={`absolute left-0 h-6 w-full overflow-visible ${w.lift}`} style={{ opacity: w.opacity }} fill={liquid}>
              <motion.path d={wavePath} animate={{ x: [-100, 0] }} transition={{ duration: w.speed, repeat: Infinity, ease: "linear" }} />
            </motion.svg>
          ))}
        </motion.div>
        <span aria-hidden className="absolute top-[9%] left-[18%] h-[22%] w-[34%] -rotate-30 rounded-full bg-white/18 blur-[3px]" />
        <p className="absolute inset-0 grid place-items-center text-6xl font-black tracking-tighter text-white drop-shadow-[0_3px_14px_rgb(0_0_0/0.8)]">
          <span><CountUp value={weight} suffix="%" /></span>
        </p>
      </div>
    </div>
  );
}

export function HowRpi() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading title="How" accent="RI² Works" description="Scout calculates your RI² by analyzing multiple reliability factors with weighted importance" />

      <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
        {factors.map((f, i) => (
          <li key={f.title} className="text-center">
            <Sphere weight={f.weight} liquid={f.liquid} delay={i * 0.25} />
            <span className="bg-navy-2 mx-auto mt-6 grid size-12 place-items-center rounded-2xl border border-white/15" style={{ color: f.liquid }}>
              <f.icon aria-hidden className="size-6" />
            </span>
            <h3 className="mt-3 text-lg font-extrabold">{f.title}</h3>
            <p className="text-body mt-1 text-[15px]">{f.text}</p>
          </li>
        ))}
      </ul>

      {/* Pipes: thicker for heavier weights, all draining into the score. */}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="mt-4 hidden h-32 w-full lg:block" fill="none">
        {factors.map((f, i) => {
          const d = `M${12.5 + i * 25} 0C${12.5 + i * 25} 65 50 35 50 100`;
          return (
            <g key={f.title}>
              <path d={d} stroke={f.liquid} strokeOpacity="0.3" strokeWidth={f.weight / 4} vectorEffect="non-scaling-stroke" />
              <path d={d} pathLength={100} stroke={f.liquid} strokeWidth={f.weight / 4} strokeLinecap="round" strokeDasharray="14 86" vectorEffect="non-scaling-stroke" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-i * 0.6}s` }} />
              <path d={d} stroke="#fff" strokeWidth="1.5" strokeDasharray="1 9" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" />
            </g>
          );
        })}
      </svg>
      <div aria-hidden className="relative mx-auto mt-10 grid size-36 place-items-center lg:mt-0">
        <span className="border-accent-bright/60 absolute inset-0 animate-ping rounded-full border-2 [animation-duration:2.4s] motion-reduce:hidden" />
        <span className="animate-orbit-fast border-accent-bright/70 absolute -inset-3 rounded-full border-2 border-dashed [animation-duration:12s]" />
        <span className="from-brand to-ink grid size-32 place-items-center rounded-full bg-linear-150 shadow-[0_0_70px_#22d3ee]">
          <span className={`${gradientText} text-4xl font-black`}>RI²</span>
        </span>
      </div>

      <div className="beam-border bg-ink/90 relative mx-auto mt-16 grid max-w-4xl items-center gap-8 rounded-[2rem] border border-white/12 p-8 shadow-[0_30px_80px_rgb(0_0_0/0.5)] sm:grid-cols-[1.4fr_1fr] sm:p-10">
        <div>
          <span className="bg-accent text-ink grid size-14 place-items-center rounded-2xl shadow-[0_0_30px_#22d3ee]">
            <SlidersHorizontal aria-hidden className="size-7" />
          </span>
          <h3 className="mt-5 text-2xl font-extrabold tracking-tight">Customizable Weighting</h3>
          <p className="text-body mt-3 leading-relaxed">Every organization is different. Scout allows you to customize the weight of each factor based on what matters most to your business and industry.</p>
        </div>
        {/* Decorative dials drifting between settings. */}
        <div aria-hidden className="space-y-5">
          {factors.map((f, i) => (
            <div key={f.title} className="relative h-2 rounded-full bg-white/10">
              <motion.div className="absolute inset-y-0 left-0 rounded-full" style={{ background: f.liquid }} animate={{ width: [`${f.weight * 2}%`, `${35 + ((i * 29) % 55)}%`, `${f.weight * 2}%`] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}>
                <span className="absolute top-1/2 -right-2.5 size-5 -translate-y-1/2 rounded-full border-4 bg-white shadow-[0_0_16px_currentColor]" style={{ borderColor: f.liquid }} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
