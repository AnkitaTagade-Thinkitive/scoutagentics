// One large card per guide: its screenshot lifts off a coloured stage on hover, with the
// guide's opening line and section headings underneath. The whole card opens the guide.
import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tilt } from "@/components/ui/tilt";
import { helpGuides } from "@/data/help-guides";
import { live } from "@/data/site";

export function GuideCards() {
  return (
    <section aria-label="Guides" className="mx-auto max-w-6xl px-6 pt-8 pb-24">
      <ul className="grid gap-8 lg:grid-cols-2">
        {helpGuides.map((g, i) => (
          <li key={g.id} id={g.id} className="scroll-mt-28">
            <Reveal delay={(i % 2) * 0.14} className="h-full">
              <Tilt depth={6} className="h-full">
                <SpotlightCard className="h-full rounded-[2rem] bg-[#08222f]/85! shadow-[0_30px_70px_rgb(0_0_0/0.45)]">
                  <a href={live(g.path)} className="group/guide relative flex h-full flex-col">
                    {/* The stage the screenshot stands on, in the guide's own colour. */}
                    <span className="relative block overflow-hidden rounded-t-[2rem] px-6 pt-8 pb-5 sm:px-9" style={{ background: `radial-gradient(ellipse at 50% 100%, ${g.color}66, ${g.color}1f 55%, transparent 85%)` }}>
                      <span aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.18)_1px,transparent_1.4px)] [background-size:22px_22px] [mask-image:linear-gradient(transparent,#000)]" />
                      <span aria-hidden className="absolute inset-x-[14%] bottom-3 h-8 rounded-[100%] opacity-60 blur-xl transition-opacity duration-500 group-hover/guide:opacity-100" style={{ background: g.color }} />
                      <span className="relative block aspect-[4/3] transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:perspective(1100px)_rotateX(9deg)] group-hover/guide:[transform:perspective(1100px)_rotateX(0deg)_translateY(-10px)_scale(1.05)] group-focus-visible/guide:[transform:perspective(1100px)_rotateX(0deg)_translateY(-10px)] motion-reduce:transition-none">
                        <Image src={`/images/help-guide/${g.image.file}.webp`} alt={g.image.alt} fill sizes="(min-width: 64rem) 500px, 100vw" className="object-contain drop-shadow-[0_22px_28px_rgb(0_0_0/0.5)]" />
                      </span>
                    </span>

                    <div className="flex flex-1 flex-col border-t border-white/10 p-6 sm:p-8">
                      <div className="flex items-center gap-4">
                        <span className="grid size-13 shrink-0 place-items-center rounded-2xl text-slate-950" style={{ background: g.color, boxShadow: `0 0 28px ${g.color}88` }}>
                          <g.icon aria-hidden className="size-6" />
                        </span>
                        <h2 className="text-xl sm:text-2xl leading-tight font-extrabold">{g.title}</h2>
                      </div>
                      <p className="text-body mt-4 leading-relaxed">{g.intro}</p>
                      <p className="text-muted mt-5 text-xs font-bold tracking-[0.2em] uppercase">In this guide</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {g.topics.map((t) => (
                          <li key={t} className="flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 text-sm">
                            <FileText aria-hidden className="size-3.5 shrink-0" style={{ color: g.color }} />
                            {t}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto pt-7">
                        <span className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-bold shadow-[0_0_28px_rgb(14_165_233/0.5)]">
                          Read More <ArrowRight aria-hidden className="size-4 transition-transform group-hover/guide:translate-x-1.5" />
                        </span>
                      </span>
                    </div>
                  </a>
                </SpotlightCard>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
