// "Heartbeat" (custom): a large heart beats in rings behind the closing offer.
import { ArrowRight, HeartPulse } from "lucide-react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function HcCta() {
  return (
    <section id="healthcare-demo" className="scroll-mt-24 px-6 py-10">
      <style>{`
        @keyframes hc-beat { 0%, 40%, 100% { transform: scale(1) } 10% { transform: scale(1.2) } 20% { transform: scale(1) } 30% { transform: scale(1.12) } }
        @keyframes hc-ring { from { transform: scale(0.35); opacity: .9 } to { transform: scale(2.6); opacity: 0 } }
      `}</style>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-cyan-300/35 bg-[radial-gradient(ellipse_at_50%_0%,#0c6983,#06161f_68%)] px-6 py-10 text-center shadow-[0_0_90px_rgb(34_211_238/0.22)]">
        <div aria-hidden className="relative mx-auto grid size-20 place-items-center">
          {[0, 1, 2].map((i) => (
            <span key={i} className="absolute inset-0 rounded-full border-2 border-emerald-300 opacity-0 motion-safe:animate-[hc-ring_2.7s_ease-out_infinite]" style={{ animationDelay: `${i * 0.9}s` }} />
          ))}
          <span className="relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-cyan-500 text-slate-950 shadow-[0_0_70px_rgb(52_211_153/0.7)] motion-safe:animate-[hc-beat_1.8s_ease-in-out_infinite]">
            <HeartPulse className="size-7" strokeWidth={2.2} />
          </span>
        </div>
        <h2 className="relative mx-auto mt-5 max-w-4xl text-3xl sm:text-[2.75rem] leading-[1.1] font-extrabold tracking-tight text-balance">
          Explore a healthcare AI workflow <span className={cn(gradientText, "pb-1")}>with Scout</span>
        </h2>
        <p className="text-soft relative mx-auto mt-3 max-w-2xl text-[15px]">See how purpose-built agents can support clinical or revenue cycle teams while keeping professional judgment central.</p>
        <a href={DEMO_URL} className="from-sky-cta to-cyan-cta relative mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold shadow-[0_0_44px_rgb(14_165_233/0.65)] transition hover:-translate-y-0.5">
          Schedule a Healthcare AI Demo <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}
