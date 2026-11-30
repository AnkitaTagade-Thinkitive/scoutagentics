"use client";

// "Card reader" (custom): five giant punch cards, a nod to the mainframe, feed sideways
// through a reader as the page scrolls. Without pinning they simply stack.
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";
import { CapabilityArt } from "./capability-art";

const cards = [
  { title: "Understand Your Applications", text: "Explore code, application structures, and database interactions to build deeper knowledge of your legacy software." },
  { title: "Upgrade & Modernize", text: "Upgrade and refactor existing COBOL code or modernize to Java, C++, and more—choosing the path that fits your business." },
  { title: "Improve Performance", text: "Analyze job logs, CPU usage, and database calls. Use reports and machine learning to identify trends, recurring issues, and performance improvement opportunities." },
  { title: "Support Your Developers", text: "Analyze and build COBOL applications in an integrated code workbench with inline debugging, code explanations, and AI-assisted recommendations." },
  { title: "Connect & Explore Your Data", text: "Build ETL pipelines for mainframe databases and data lakes. Query data and create subsets for analysis and processing." },
];

const COUNT = cards.length;
/** Sideways scrolling needs a wide, tall enough screen and motion enabled. Matches the CSS below. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

/** Which holes are punched: a fixed pattern per card, like a real 80-column card. */
const punched = (card: number, hole: number) => (hole * 7 + card * 13 + Math.floor(hole / 24) * 5) % 9 === 0;

export function PunchCards() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const position = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.round(Math.max(0, Math.min(1, v)) * (COUNT - 1))));

  const jump = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / (COUNT - 1)) * (track.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section aria-label="Capabilities" className="pt-20 pb-10">
      <div className="px-6">
        <SectionHeading eyebrow="Capabilities" title="Deeper insight." accent="More ways to move forward." />
      </div>

      <div ref={trackRef} className="mt-12 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:mt-0 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:h-[420vh]">
        <div className="[@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:sticky [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:top-0 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:flex [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:h-dvh [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:flex-col [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:justify-center [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:overflow-hidden [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:pt-16">
          <div className="relative">
            {/* The reader: a glowing gate the current card sits in. */}
            <div aria-hidden className="pointer-events-none absolute inset-y-[-1.5rem] left-1/2 z-20 hidden w-[calc(min(44rem,72vw)+2.5rem)] -translate-x-1/2 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:block">
              {["top-0", "bottom-0"].map((edge) => (
                <span key={edge} className={cn("absolute inset-x-0 h-3 rounded-full bg-[linear-gradient(90deg,transparent,#73fdff,transparent)] shadow-[0_0_30px_#22d3ee]", edge)} />
              ))}
            </div>
            <motion.ol
              style={{ "--shift": position } as unknown as React.CSSProperties}
              className="flex flex-col items-center gap-6 px-4 [--card:min(44rem,72vw)] [--gap:3rem] [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:w-max [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:flex-row [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:gap-[var(--gap)] [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:px-[calc((100vw-var(--card))/2)] [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:[transform:translate3d(calc(var(--shift,0)*-4*(var(--card)+var(--gap))),0,0)]"
            >
              {cards.map((card, i) => (
                <li
                  key={card.title}
                  className={cn(
                    "w-full max-w-[44rem] shrink-0 transition-[opacity,scale] duration-500 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:w-[var(--card)]",
                    active !== i && "[@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:scale-90 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:opacity-35",
                  )}
                >
                  {/* The clipped top-left corner of a punch card. */}
                  <div className="h-full bg-[linear-gradient(135deg,#fcd34d,#22d3ee_40%,#0c6983)] p-[2px] [clip-path:polygon(2.8rem_0,100%_0,100%_100%,0_100%,0_2.8rem)]">
                    <div className="h-full bg-[linear-gradient(160deg,#0c394a,#06161f_65%)] p-6 [clip-path:polygon(2.75rem_0,100%_0,100%_100%,0_100%,0_2.75rem)] sm:p-8">
                      <div aria-hidden className="mb-5 grid grid-cols-[repeat(24,minmax(0,1fr))] gap-x-1 gap-y-1.5 pl-8">
                        {Array.from({ length: 72 }, (_, hole) => (
                          <span key={hole} className={cn("h-3 rounded-[2px] transition-colors duration-300", punched(i, hole) && active >= i ? "bg-amber-300 shadow-[0_0_8px_#fcd34d]" : "bg-black/45")} style={{ transitionDelay: `${(hole % 24) * 22}ms` }} />
                        ))}
                      </div>
                      <div className="grid items-center gap-6 sm:grid-cols-[1.1fr_0.9fr]">
                        <div>
                          <p aria-hidden className="font-mono text-6xl leading-none font-black text-amber-300">0{i + 1}</p>
                          <h3 className="mt-4 text-xl leading-tight font-extrabold sm:text-2xl">{card.title}</h3>
                          <p className="text-soft mt-3 leading-relaxed">{card.text}</p>
                        </div>
                        <CapabilityArt index={i} />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>
          <div className="mt-12 hidden justify-center gap-2.5 [@media(min-width:1024px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:flex">
            {cards.map((c, i) => (
              <button key={c.title} type="button" onClick={() => window.matchMedia(PIN_QUERY).matches && jump(i)} aria-label={`Show ${c.title}`} aria-current={active === i ? "step" : undefined} className={cn("h-3 cursor-pointer rounded-full transition-all", active === i ? "w-12 bg-amber-300 shadow-[0_0_14px_#fcd34d]" : "w-3 bg-white/25 hover:bg-white/50")} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
