// The closing offer, in a card with a soft glow.
import { ArrowRight } from "lucide-react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function McCta() {
  return (
    <section className="px-6 py-10">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-cyan-300/35 bg-[radial-gradient(ellipse_at_50%_0%,#0c6983,#06161f_68%)] px-6 py-14 text-center shadow-[0_0_90px_rgb(34_211_238/0.22)]">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(14_165_233/0.35),transparent_68%)]" />
        <h2 className="relative text-3xl sm:text-[2.75rem] leading-[1.1] font-extrabold tracking-tight text-balance">
          See your AI workforce <span className={cn(gradientText, "block")}>in action.</span>
        </h2>
        <p className="text-body relative mx-auto mt-3 max-w-xl text-[15px]">Book a demo and take command of every agent across your organization — from a single hub.</p>
        <div className="relative mt-6 flex flex-wrap justify-center gap-3">
          <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold shadow-[0_0_44px_rgb(14_165_233/0.65)] transition hover:-translate-y-0.5">
            Schedule a Demo <ArrowRight aria-hidden className="size-4" />
          </a>
          <a href={DEMO_URL} className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5">Talk to an Expert</a>
        </div>
      </div>
    </section>
  );
}
