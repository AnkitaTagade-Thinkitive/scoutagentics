"use client";

// The one blog section used on every page (custom): a large featured article beside the list of
// all of them. It pauses on hover, keyboard focus or the pause button, and does not
// auto-advance when reduced motion is requested. Pages pass in only their own content.
import { ArrowRight, ArrowUpRight, Clock, Pause, Play, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { live } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/home/section-heading";
import { IconCover, PictureCover } from "./blog-covers";

export type Article = {
  tag: string;
  title: string;
  /** Leave out for an article that is not published yet; it is shown as "Upcoming". */
  href?: string;
  date?: string;
  image?: string;
  alt?: string;
  /** Thumbnail, and featured cover art, for an article that has no picture yet. */
  icon?: LucideIcon;
};

const SECONDS_PER_ARTICLE = 7;

export function BlogShowcase({
  title,
  accent,
  description,
  articles: posts,
  viewMore = false,
}: {
  title: string;
  accent: string;
  description: string;
  articles: Article[];
  /** Shows the "View more blogs" button under the section. */
  viewMore?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const progress = useMotionValue(0);
  const playing = inView && !paused && !hovering && !focused && !reduceMotion;

  // A frame loop (not a CSS animation) so pausing keeps the progress where it is.
  useAnimationFrame((_, delta) => {
    if (!playing) return;
    const next = progress.get() + Math.min(delta, 100) / (SECONDS_PER_ARTICLE * 1000);
    if (next < 1) return progress.set(next);
    progress.set(0);
    setActive((a) => (a + 1) % posts.length);
  });

  const select = (i: number) => {
    progress.set(0);
    setActive(i);
  };

  const post = posts[active];
  const Stage = post.href ? "a" : "div";

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading title={title} accent={accent} description={description} />

      <div
        ref={ref}
        className="mt-14 grid gap-6 lg:grid-cols-[1.55fr_1fr]"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        {/* Featured stage */}
        <Stage
          href={post.href}
          className="bg-ink/90 group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/12 shadow-[0_40px_90px_rgb(0_0_0/0.55),0_0_70px_rgb(34_211_238/0.2)]"
        >
          <div aria-hidden={post.alt ? undefined : true} className="bg-ink relative aspect-[1200/630] overflow-hidden">
            <AnimatePresence initial={false}>
              {/* Each new cover opens as a widening circle over the previous one. */}
              <motion.div
                key={post.title}
                className="absolute inset-0"
                initial={reduceMotion ? false : { clipPath: "circle(0% at 100% 100%)" }}
                animate={{ clipPath: "circle(150% at 100% 100%)", zIndex: 1 }}
                exit={{ opacity: 0.99, zIndex: 0, transition: { duration: 0.9 } }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              >
                <Cover article={post} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative flex flex-1 items-end justify-between gap-5 border-t border-white/10 p-6 sm:p-8">
            <motion.div key={post.title} initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}>
              <span className="border-accent-bright/40 bg-accent-bright/10 text-accent-bright rounded-full border px-3 py-1 text-xs font-semibold">{post.tag}</span>
              <p className="mt-4 text-xl leading-tight font-extrabold tracking-tight text-balance sm:text-2xl">{post.title}</p>
              <p className="text-accent mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
                {post.href ? (
                  <span className="flex items-center gap-2">Read blog <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
                ) : (
                  <span className="text-muted flex items-center gap-2"><Clock aria-hidden className="size-4" /> Upcoming</span>
                )}
                {post.date && <span className="text-muted font-normal">{post.date}</span>}
              </p>
            </motion.div>
            {post.href && <span aria-hidden className="bg-accent text-ink hidden size-14 shrink-0 place-items-center rounded-full shadow-[0_0_34px_#22d3ee] transition-transform duration-500 group-hover:rotate-45 sm:grid">
              <ArrowUpRight className="size-7" />
            </span>}
          </div>
        </Stage>

        {/* All three articles */}
        <div className="flex flex-col gap-4">
          <ul className="flex flex-1 flex-col gap-4">
            {posts.map((p, i) => {
              const on = active === i;
              return (
                <li
                  key={p.title}
                  className={cn(
                    "relative flex flex-1 items-center gap-4 overflow-hidden rounded-3xl border p-5 transition-all duration-500",
                    on ? "border-accent/70 bg-brand/35 shadow-[0_0_44px_rgb(34_211_238/0.3)] lg:-translate-x-2" : "bg-navy-2/70 border-white/10 hover:border-white/35",
                  )}
                >
                  {/* Covers the whole card: selects which article is on the stage. */}
                  <button type="button" onClick={() => select(i)} aria-pressed={on} aria-label={`Feature article: ${p.title}`} className="absolute inset-0 cursor-pointer rounded-3xl" />
                  <span aria-hidden className={cn("pointer-events-none relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl border transition-transform duration-500", on ? "border-accent-bright scale-105" : "border-white/15", "from-brand to-ink bg-linear-135")}>
                    {p.image ? <Image src={p.image} alt="" fill sizes="80px" className="object-cover" /> : p.icon && <p.icon className={cn("size-9", on ? "text-accent-bright" : "text-accent/70")} />}
                  </span>
                  <div className="pointer-events-none relative min-w-0">
                    <p className="text-accent text-[11px] font-bold tracking-widest uppercase">{p.tag}</p>
                    <h3 className={cn("mt-1.5 leading-snug font-bold text-balance transition-colors", on ? "text-white" : "text-soft")}>{p.title}</h3>
                    {p.date && <p className="text-muted mt-1 text-xs">{p.date}</p>}
                    {p.href ? (
                      <a href={p.href} className="text-accent hover:text-accent-bright pointer-events-auto mt-2 inline-flex items-center gap-1.5 text-sm font-semibold">
                        Read blog <ArrowRight aria-hidden className="size-3.5" />
                      </a>
                    ) : (
                      <span className="text-muted mt-2 flex items-center gap-1.5 text-sm"><Clock aria-hidden className="size-3.5" /> Upcoming</span>
                    )}
                  </div>
                  {on && !reduceMotion && (
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/10">
                      <motion.span className="from-brand to-accent-bright block h-full origin-left bg-linear-to-r shadow-[0_0_12px_#22d3ee]" style={{ scaleX: progress }} />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {!reduceMotion && (
            <button type="button" onClick={() => setPaused((v) => !v)} className="text-muted mx-auto flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs hover:text-white">
              {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
              {paused ? "Resume auto-play" : "Pause auto-play"}
            </button>
          )}
        </div>
      </div>

      {viewMore && <div className="mt-12 text-center">
        <a href={live("/blog/")} className="beam-border bg-brand hover:bg-brand-dark group relative inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold shadow-[0_0_34px_rgb(12_105_131/0.7)] transition hover:-translate-y-0.5">
          View more blogs <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>}
    </section>
  );
}

function Cover({ article }: { article: Article }) {
  if (article.image) return <PictureCover src={article.image} alt={article.alt} />;
  return article.icon ? <IconCover icon={article.icon} /> : null;
}
