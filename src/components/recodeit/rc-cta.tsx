// The closing offer, in a card with a soft glow.
import { ArrowRight } from "lucide-react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function RcCta() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-cyan-300/35 bg-[radial-gradient(ellipse_at_50%_0%,#0c6983,#06161f_65%)] px-6 py-14 text-center shadow-[0_0_90px_rgb(34_211_238/0.22)]">
        <h2 className="text-3xl sm:text-[2.75rem] leading-tight font-extrabold tracking-tight">
          See RecodeIT <span className={cn(gradientText, "pb-1")}>in action</span>
        </h2>
        <p className="text-soft mx-auto mt-3 max-w-2xl text-[15px]">Discover how RecodeIT can help your team understand, improve, and modernize your mainframe applications.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold shadow-[0_0_44px_rgb(14_165_233/0.65)] transition hover:-translate-y-0.5">
            Schedule a Demo <ArrowRight aria-hidden className="size-4" />
          </a>
          <a href="/contact-us" className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5">Talk to an Expert</a>
        </div>
      </div>
    </section>
  );
}
