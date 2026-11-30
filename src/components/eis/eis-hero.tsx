import { Activity, ArrowRight, FileText, Server, Share2, type LucideIcon } from "lucide-react";
import { gradientText } from "@/components/home/section-heading";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Tilt } from "@/components/ui/tilt";
import { DEMO_URL } from "@/data/site";
import { EventRain } from "./event-rain";
import { OverviewVideo } from "./overview-video";

const streams: { label: string; rate: string; icon: LucideIcon; color: string; shape: string }[] = [
  { label: "Network Events", rate: "3,247 events/min", icon: Share2, color: "#38bdf8", shape: "M0 20L14 8L22 31L34 4L45 26L58 13L66 35L80 6L92 28L104 17L113 33L127 3L138 24L150 11L161 32L174 7L186 27L200 20" },
  { label: "Application Logs", rate: "1,892 events/min", icon: FileText, color: "#a5b4fc", shape: "M0 20H18V6H30V33H47V14H61V28H74V4H92V24H108V10H119V35H137V17H152V30H168V7H184V20H200" },
  { label: "Infrastructure Metrics", rate: "5,124 events/min", icon: Server, color: "#2dd4bf", shape: "M0 22C10 2 18 38 30 18S52 4 62 30S86 8 96 24S118 40 130 12S154 34 166 16S188 6 200 22" },
];

export function EisHero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      <EventRain />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_50%_26%,rgb(7_24_35/0.92),transparent)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <h1 className="glass beam-border text-accent-bright inline-block rounded-full px-5 py-2 text-sm font-semibold sm:text-base">
          Event Intelligence Platform
        </h1>
        <h2 className="mt-8 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-[-0.035em]">
          <span className="animate-rise block">Turn Every Event Into</span>
          <span className="animate-rise block pb-2 [animation-delay:0.2s]">
            <span className={`${gradientText} drop-shadow-[0_0_40px_rgb(34_211_238/0.6)]`}>Actionable Intelligence</span>
          </span>
        </h2>
        <p className="text-soft mx-auto mt-6 max-w-3xl text-lg leading-relaxed">
          Event Intelligence System (EIS) correlates, analyzes, and prioritizes millions of infrastructure events in real
          time—eliminating noise and surfacing only what truly impacts your business.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <HoverBorderGradient href={DEMO_URL}>
            Book a Demo <ArrowRight aria-hidden className="size-4" />
          </HoverBorderGradient>
          <OverviewVideo />
        </div>
      </div>

      <Console />
    </section>
  );
}

/** Noisy streams on the left funnel into one clean, correlated signal on the right. */
function Console() {
  return (
    <div className="relative z-10 mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div aria-hidden className="absolute -inset-y-16 inset-x-10 rounded-full bg-[radial-gradient(ellipse,rgb(34_211_238/0.35),transparent_68%)]" />
      <Tilt depth={4}>
        <div className="beam-border bg-ink/95 relative rounded-[2rem] border border-white/12 p-5 shadow-[0_50px_110px_rgb(0_0_0/0.65)] sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <h2 className="flex items-center gap-2.5 text-lg font-bold sm:text-xl">
              <Activity aria-hidden className="text-accent size-6" /> Event Correlation
            </h2>
            <p className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1 text-sm font-semibold text-emerald-300">
              <span aria-hidden className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] motion-safe:animate-pulse" /> Active
            </p>
          </div>

          <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1.5fr_0.5fr_1fr]">
            <ul className="space-y-3">
              {streams.map((s, i) => (
                <li key={s.label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/4 p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl" style={{ background: `${s.color}22`, color: s.color }}>
                    <s.icon aria-hidden className="size-5" />
                  </span>
                  <span className="w-44 shrink-0 max-sm:w-auto">
                    <span className="block text-[15px] font-bold">{s.label}</span>
                    <span className="text-muted block text-sm tabular-nums">{s.rate}</span>
                  </span>
                  {/* Live waveform: a bright pulse runs along a jagged trace. */}
                  <svg aria-hidden viewBox="0 0 200 40" preserveAspectRatio="none" className="h-10 min-w-0 flex-1 max-sm:hidden" fill="none">
                    <path d={s.shape} stroke={s.color} strokeOpacity="0.3" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                    <path d={s.shape} pathLength={100} stroke={s.color} strokeWidth="2.5" strokeDasharray="28 72" className="animate-pulse-line drop-shadow-[0_0_4px_currentColor] motion-reduce:hidden" style={{ animationDelay: `${-i * 0.8}s` }} />
                  </svg>
                </li>
              ))}
            </ul>

            {/* Funnel */}
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full max-lg:hidden" fill="none">
              {[16, 50, 84].map((y, i) => (
                <g key={y}>
                  <path d={`M0 ${y}C55 ${y} 45 50 100 50`} stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                  <path d={`M0 ${y}C55 ${y} 45 50 100 50`} pathLength={100} stroke="#e6ffff" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="12 88" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-i * 0.7}s` }} />
                </g>
              ))}
            </svg>

            <div className="beam-border from-brand/60 to-ink relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-linear-160 p-6 text-center">
              <div aria-hidden className="relative grid size-28 place-items-center">
                <span className="border-accent-bright/60 absolute inset-0 animate-ping rounded-full border-2 [animation-duration:2.2s] motion-reduce:hidden" />
                <span className="animate-orbit-fast border-accent-bright/70 absolute inset-2 rounded-full border-2 border-dashed [animation-duration:8s]" />
                <span className="bg-accent-bright text-ink grid size-16 place-items-center rounded-full shadow-[0_0_55px_#22d3ee]">
                  <Activity className="size-8" />
                </span>
              </div>
              <p className="mt-5 text-lg font-bold">Correlated Incidents</p>
              <p className={`${gradientText} mt-1 text-2xl font-extrabold`}>85% noise reduction</p>
            </div>
          </div>
        </div>
      </Tilt>
    </div>
  );
}
