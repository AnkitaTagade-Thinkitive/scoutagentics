import { ArrowRight, Check, Star } from "lucide-react";
import Image from "next/image";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";
import { Terrain } from "./terrain";

const points = ["Discover AI opportunities ranked by ROI", "Build and govern intelligent agents", "Optimize operations with AI"];

const badges = [
  { icon: "aws", title: "AWS Qualified Software", sub: "Verified Partner" },
  { icon: "hipaa", title: "HIPAA Compliant", sub: "Healthcare Ready", href: "http://trust.anisolutions.com" },
  { icon: "soc2", title: "SOC 2 Type II", sub: "Certified", href: "http://trust.anisolutions.com" },
  { icon: "trustpilot", title: "Trustpilot", sub: "4.6 / 5", stars: true },
];

export function AtpHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-14 lg:pt-36">
      <div aria-hidden className="absolute top-24 right-[-10%] size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.25),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div className="animate-rise text-center lg:text-left">
          <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2">
            <span aria-hidden className="bg-accent-bright size-2 animate-pulse rounded-full shadow-[0_0_10px_#73fdff]" />
            <h1 className="text-sm font-semibold tracking-wide">Agentic Transformation Platform</h1>
          </div>
          <h2 className="mt-6 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-tight text-balance">
            AI Transformation Starts with <span className={cn(gradientText, "block")}>the Right Opportunity.</span>
          </h2>
          <p className="text-body mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0">
            Your AI transformation starts with finding the right opportunity. Scout helps organizations discover where AI will create the greatest impact, build trusted AI agents, and govern them with confidence — all from one agentic platform.
          </p>
          <ul className="mx-auto mt-6 w-fit space-y-2.5 text-left lg:mx-0">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium">
                <span className="bg-accent text-ink grid size-6 shrink-0 place-items-center rounded-full">
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-7 py-3.5 font-semibold text-white shadow-[0_0_34px_rgb(14_165_233/0.5)] transition hover:-translate-y-0.5">
              Book a Free Assessment <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href="#discovery" className="glass rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5">
              Explore the Platform
            </a>
          </div>
        </div>
        <Terrain />
      </div>

      <div className="glass relative mx-auto mt-14 max-w-7xl rounded-3xl p-6">
        <p className="text-muted text-center text-[11px] font-semibold tracking-[0.25em] uppercase">Trusted and certified</p>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b) => {
            const body = (
              <>
                <Image src={`/images/${b.icon}.svg`} alt="" width={52} height={52} className="size-13 object-contain" />
                <span>
                  <span className="block text-[15px] font-semibold">{b.title}</span>
                  <span className="text-muted flex items-center gap-1.5 text-[13px]">
                    {b.stars && (
                      <span aria-hidden className="flex">
                        {Array.from({ length: 5 }, (_, s) => (
                          <Star key={s} className="size-3 fill-amber-500 text-amber-500" />
                        ))}
                      </span>
                    )}
                    {b.sub}
                  </span>
                </span>
              </>
            );
            return (
              <li key={b.title} className="flex justify-center">
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl transition hover:-translate-y-0.5">{body}</a>
                ) : (
                  <span className="flex items-center gap-3">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
