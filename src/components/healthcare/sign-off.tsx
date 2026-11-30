"use client";

// "Sign-off desk" (custom): an example draft stays a draft until the visitor signs it, which
// plays the part of the clinician or billing professional. Nothing is saved or sent.
import { Check, Eraser, PenTool } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const steps = [
  "Agent works from supplied or connected information",
  "Missing or uncertain details are flagged",
  "Output stays a draft, summary, or recommendation",
  "A clinician or billing professional makes the final decision",
];

/** Pen travel, in pixels, that counts as a signature rather than a stray tap. */
const ENOUGH = 90;

export function SignOff() {
  const deskRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stroke = useRef<{ x: number; y: number } | null>(null);
  const travelled = useRef(0);
  const seen = useInView(deskRef, { once: true, amount: 0.35 });
  const reduceMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState(0);
  const [signed, setSigned] = useState(false);
  const [typed, setTyped] = useState(false);
  const reached = signed ? 4 : reduceMotion ? 3 : stage;

  // The first three steps play by themselves; the fourth needs a person.
  useEffect(() => {
    if (!seen || reduceMotion || stage >= 3) return;
    const timer = setTimeout(() => setStage((s) => s + 1), 900);
    return () => clearTimeout(timer);
  }, [seen, reduceMotion, stage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width === Math.round(width * ratio) && canvas.height === Math.round(height * ratio)) return;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
    });
    resize.observe(canvas);
    return () => resize.disconnect();
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const from = stroke.current;
    const ctx = e.currentTarget.getContext("2d");
    if (!from || !ctx) return;
    const to = point(e);
    ctx.strokeStyle = "#a7f3d0";
    ctx.shadowColor = "#34d399";
    ctx.shadowBlur = 8;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    travelled.current += Math.hypot(to.x - from.x, to.y - from.y);
    stroke.current = to;
  };

  const lift = () => {
    if (!stroke.current) return;
    stroke.current = null;
    if (travelled.current >= ENOUGH) setSigned(true);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    travelled.current = 0;
    setSigned(false);
    setTyped(false);
  };

  return (
    <section id="healthcare-workflow" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <div className="text-center">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Governance</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-3xl sm:text-[2.75rem] leading-[1.08] font-extrabold tracking-tight text-balance">
            Healthcare AI governance that <span className={gradientText}>makes review part of the workflow</span>
          </h2>
          <div className="text-body mx-auto mt-6 max-w-3xl space-y-3 leading-relaxed sm:text-lg">
            <p>Reliable healthcare AI needs visibility into how outputs are produced and where human judgment applies.</p>
            <p>The suite works from supplied or connected information, flags missing details, and keeps outputs as drafts, summaries, or recommendations.</p>
            <p>
              Scout&apos;s governance relies on <strong className="text-white">The Critic</strong> and <strong className="text-white">AI²</strong> to set verifiable commitments for agent behavior and maintain human oversight.
            </p>
          </div>
        </div>
      </Reveal>

      <div ref={deskRef} className="mt-14 grid items-stretch gap-6 lg:grid-cols-2">
        <div>
          <h3 className="text-xl font-extrabold">How output moves through review</h3>
          <ol className="mt-5 space-y-3">
            {steps.map((s, i) => {
              const on = reached > i;
              const waiting = i === 3 && reached === 3;
              return (
                <li key={s} className={cn("relative flex items-center gap-4 rounded-2xl border-2 p-4 transition-all duration-500", on ? "border-emerald-300/70 bg-emerald-400/10 shadow-[0_0_30px_rgb(110_231_183/0.2)]" : waiting ? "border-amber-300 bg-amber-300/10 motion-safe:animate-pulse" : "border-white/12 bg-white/[0.03]")}>
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-full text-lg font-black transition-colors duration-500", on ? "bg-emerald-300 text-slate-950" : waiting ? "bg-amber-300 text-slate-950" : "bg-white/10")}>
                    {on ? <Check aria-hidden className="size-6" strokeWidth={3} /> : i + 1}
                    <span className="sr-only">{on ? `Step ${i + 1} done` : ""}</span>
                  </span>
                  <span className="font-semibold sm:text-lg">{s}</span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* The example output */}
        <div className={cn("relative flex flex-col overflow-hidden rounded-3xl border-2 bg-[#061923] p-6 transition-[border-color,box-shadow] duration-700", signed ? "border-emerald-300 shadow-[0_0_80px_rgb(110_231_183/0.35)]" : "border-amber-300/70 shadow-[0_0_60px_rgb(251_191_36/0.18)]")}>
          <p className="text-muted text-xs font-bold tracking-[0.2em] uppercase">Example output</p>
          <div aria-hidden className="mt-4 space-y-2.5">
            {[92, 78, 86].map((w, i) => (
              <motion.span key={w} className="block h-3 rounded-full bg-white/18" initial={{ width: 0 }} animate={{ width: seen || reduceMotion ? `${w}%` : 0 }} transition={{ delay: 0.4 + i * 0.35, duration: 0.8 }} />
            ))}
            <span className={cn("block w-2/3 rounded-md border border-dashed px-2 py-1 text-xs font-bold transition-opacity", reached >= 2 ? "border-amber-300 text-amber-300 opacity-100" : "opacity-0")}>Missing detail flagged</span>
          </div>

          <motion.p key={String(signed)} initial={signed && !reduceMotion ? { scale: 3, opacity: 0, rotate: -28 } : false} animate={{ scale: 1, opacity: 1, rotate: -8 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className={cn("mx-auto mt-5 w-fit rounded-xl border-4 px-6 py-2 text-center text-3xl font-black tracking-widest uppercase sm:text-4xl", signed ? "border-emerald-300 text-emerald-300" : "border-amber-300 text-amber-300")}>
            {signed ? "Reviewed" : "Draft"}
          </motion.p>

          <p role="status" className="sr-only">{signed ? "Example output marked as reviewed." : "Example output is a draft."}</p>

          <div className="mt-6">
            <p className="flex items-center gap-2 text-sm font-bold">
              <PenTool aria-hidden className="size-4 text-emerald-300" /> You are the reviewer. Draw a signature below.
            </p>
            <div className="relative mt-2">
              <canvas
                ref={canvasRef}
                aria-label="Signature box. Draw with a mouse, finger or pen, or use the button below."
                role="img"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  stroke.current = point(e);
                }}
                onPointerMove={draw}
                onPointerUp={lift}
                onPointerCancel={lift}
                className="h-32 w-full cursor-crosshair touch-none rounded-xl border-2 border-dashed border-white/30 bg-black/40"
              />
              <span aria-hidden className="pointer-events-none absolute inset-x-6 bottom-8 border-b border-white/25" />
              {typed && <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-9 text-center font-serif text-3xl text-emerald-200 italic">Example Reviewer</span>}
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={signed}
                onClick={() => {
                  setTyped(true);
                  setSigned(true);
                }}
                className="cursor-pointer rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold enabled:hover:bg-white/10 disabled:cursor-default disabled:opacity-40"
              >
                Sign with a button instead
              </button>
              <button type="button" onClick={clear} className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                <Eraser aria-hidden className="size-4" /> Clear
              </button>
            </div>
          </div>
          <p className="text-muted mt-4 text-xs">Illustration only. Nothing you draw is saved or sent, and this is not how signing works in the product.</p>
        </div>
      </div>
    </section>
  );
}
