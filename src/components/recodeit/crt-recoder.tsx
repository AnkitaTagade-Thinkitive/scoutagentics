"use client";

// "Recoding monitor" (custom): a retro tube screen where the COBOL from the product picture
// scrambles, line by line, into Java and C++. The code is a hand-written illustration.
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const programs = [
  {
    name: "COBOL",
    file: "PAYROLL.cbl",
    tone: "text-amber-300 [text-shadow:0_0_10px_rgb(252_211_77/0.7)]",
    lines: ["PROGRAM-ID. PAYROLL.", "DATA DIVISION.", "01 WS-EMP-REC.", "   05 GROSS PIC 9(7).", "PROCEDURE DIVISION.", "   PERFORM CALC-TAX", "   CALL 'TAXRTN'", "   STOP RUN."],
  },
  {
    name: "Java",
    file: "Payroll.java",
    tone: "text-[#73fdff] [text-shadow:0_0_10px_rgb(115_253_255/0.7)]",
    lines: ["public class Payroll {", "  record Employee(", "      int gross) {}", "  public static void", "  main(String[] args) {", "    calcTax();", "    TaxRtn.run();", "  } }"],
  },
  {
    name: "C++",
    file: "payroll.cpp",
    tone: "text-emerald-300 [text-shadow:0_0_10px_rgb(110_231_183/0.7)]",
    lines: ["struct Employee {", "  int gross;", "};", "", "int main() {", "  calcTax();", "  taxRtn();", "}"],
  },
];

const ROWS = 8;
const GLYPHS = "01<>{}[]/#$%&*+=;:ABCDEFXYZ";
const TICK_MS = 45;
const HOLD_MS = 3600;
const LAST_TICK = 40;

/** Mid-change text: settled characters on the left, a scrambled band moving right, old text after. */
function morph(from: string, to: string, tick: number, row: number) {
  const front = (tick - row * 2.2) * 1.6;
  const length = Math.max(from.length, to.length);
  let out = "";
  for (let i = 0; i < length; i++) {
    if (i < front - 4) out += to[i] ?? "";
    else if (i < front) out += (to[i] ?? from[i] ?? " ") === " " ? " " : GLYPHS[(i * 7 + row * 5 + tick * 11) % GLYPHS.length];
    else out += from[i] ?? "";
  }
  return out;
}

export function CrtRecoder() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const [{ active, previous, tick }, setScreen] = useState({ active: 0, previous: 0, tick: LAST_TICK });
  const [held, setHeld] = useState(false);
  const changing = !reduceMotion && tick < LAST_TICK;

  const show = (next: number) => setScreen((s) => (s.active === next ? s : { active: next, previous: s.active, tick: 0 }));

  useEffect(() => {
    if (!changing) return;
    const timer = setTimeout(() => setScreen((s) => ({ ...s, tick: s.tick + 1 })), TICK_MS);
    return () => clearTimeout(timer);
  }, [changing, tick]);

  useEffect(() => {
    if (!inView || held || reduceMotion || changing) return;
    const timer = setTimeout(() => setScreen((s) => ({ active: (s.active + 1) % programs.length, previous: s.active, tick: 0 })), HOLD_MS);
    return () => clearTimeout(timer);
  }, [active, inView, held, reduceMotion, changing]);

  const program = programs[active];

  return (
    <div ref={ref} className="mx-auto w-full max-w-2xl">
      {/* The monitor casing */}
      <div className="relative rounded-[2.2rem] border border-white/15 bg-[linear-gradient(160deg,#2b4a5a,#10232e_45%,#08131a)] p-3 shadow-[0_50px_100px_rgb(0_0_0/0.65),0_0_90px_rgb(34_211_238/0.25),inset_0_2px_0_rgb(255_255_255/0.14)] sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-[radial-gradient(ellipse_at_center,#07303a,#010a0e_85%)] shadow-[inset_0_0_70px_rgb(0_0_0/0.9)]" style={{ containerType: "inline-size" }}>
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-2.5 font-mono text-xs">
            <span className="text-soft font-bold">{program.file}</span>
            <span className={cn("font-bold", program.tone)}>{program.name}</span>
          </div>
          <pre aria-hidden className={cn("min-h-[56cqw] px-[4cqw] py-[3cqw] font-mono text-[4.3cqw] leading-[1.62] font-bold whitespace-pre", program.tone)}>
            {Array.from({ length: ROWS }, (_, row) => (
              <span key={row} className="block h-[1.62em]">
                {changing ? morph(programs[previous].lines[row], program.lines[row], tick, row) : program.lines[row]}
                {row === ROWS - 1 && <span className="ml-1 inline-block h-[0.9em] w-[0.55em] translate-y-[0.12em] animate-pulse bg-current" />}
              </span>
            ))}
          </pre>
          <p className="sr-only">
            Illustration of a COBOL payroll program beside Java and C++ versions. Showing {program.name}.
          </p>
          {/* Scan lines, a rolling bright band and the curve of the glass. */}
          <span aria-hidden className="pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(0deg,rgb(0_0_0/0.28)_0_1px,transparent_1px_3px)]" />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 h-24 bg-[linear-gradient(transparent,rgb(115_253_255/0.1),transparent)] motion-safe:animate-[crt-roll_5s_linear_infinite] motion-reduce:hidden" />
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_255_255/0.09),transparent_35%)]" />
          <style>{`@keyframes crt-roll { from { top: -25% } to { top: 110% } }`}</style>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 px-2">
          <span aria-hidden className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">
            <span className="size-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> RecodeIT
          </span>
          <div className="flex gap-2">
            {programs.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={active === i}
                onClick={() => {
                  setHeld(true);
                  show(i);
                }}
                className={cn("cursor-pointer rounded-md border px-3.5 py-2 font-mono text-xs font-bold shadow-[0_3px_0_rgb(0_0_0/0.6)] transition active:translate-y-0.5 active:shadow-none", active === i ? "text-ink border-cyan-200 bg-[#73fdff]" : "border-white/20 bg-white/8 hover:bg-white/15")}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Stand */}
      <div aria-hidden className="mx-auto h-8 w-32 bg-gradient-to-b from-[#10232e] to-[#08131a] [clip-path:polygon(15%_0,85%_0,100%_100%,0_100%)]" />
      <div aria-hidden className="mx-auto h-3 w-64 rounded-full bg-[#14303d] shadow-[0_0_30px_rgb(34_211_238/0.35)]" />
      <p className="text-muted mt-4 text-center text-xs">Illustrative code written for this page. It is not output from RecodeIT.</p>
    </div>
  );
}
