"use client";

// One small live example per agent. All content is invented, deliberately non-clinical in
// detail (no drugs, codes, wound pictures or measurements), and labelled as an example.
import { CircleHelp, Lock, PenLine, ScanLine, UserCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const frame = "rounded-2xl border border-white/14 bg-black/35 p-4";

const appear = (i: number, step = 0.55) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.3 + i * step },
});

export function AgentDemo({ id }: { id: string }) {
  if (id === "aiscriber") return <ScriberDemo />;
  if (id === "aria") return <AriaDemo />;
  if (id === "wound") return <WoundDemo />;
  return <DenialDemo />;
}

function ScriberDemo() {
  const note = [
    ["S", "Subjective", "Reports discomfort when climbing stairs."],
    ["O", "Objective", "Observation not stated in transcript."],
    ["A", "Assessment", "Draft for clinician to complete."],
    ["P", "Plan", "Draft for clinician to complete."],
  ];
  return (
    <div className={frame}>
      <motion.p {...appear(0)} className="rounded-xl bg-white/8 px-3 py-2 text-sm">
        <span className="text-muted font-bold">Transcript: </span>“It bothers me when I take the stairs.”
      </motion.p>
      <ul className="mt-3 space-y-2">
        {note.map(([letter, name, text], i) => (
          <motion.li key={letter} {...appear(i + 1)} className="flex gap-3 rounded-xl border border-indigo-300/30 bg-indigo-400/10 p-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-400 font-black text-slate-950">{letter}</span>
            <span className="text-sm leading-snug">
              <span className="block font-bold">{name}</span>
              <span className="text-soft">{text}</span>
            </span>
          </motion.li>
        ))}
      </ul>
      <motion.p {...appear(5.4)} className="mt-3 flex items-center gap-2 text-sm font-bold text-amber-300">
        <PenLine aria-hidden className="size-4" /> Draft. A clinician must verify and sign.
      </motion.p>
    </div>
  );
}

function AriaDemo() {
  const rows = [["Group A", "12", "Complete"], ["Group B", "8", "Complete"], ["Group C", "—", "No records found"]];
  return (
    <div className={frame}>
      <motion.p {...appear(0)} className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-cyan-500/30 px-3 py-2 text-sm">How many records are in each example group?</motion.p>
      <motion.table {...appear(1.4)} className="mt-3 w-full text-left text-sm">
        <thead>
          <tr className="text-muted border-b border-white/15">
            <th className="py-1.5 font-semibold">Group</th>
            <th className="font-semibold">Count</th>
            <th className="font-semibold">Data</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr key={r[0]} {...appear(2.2 + i, 0.4)} className={cn("border-b border-white/8", r[1] === "—" && "text-amber-300")}>
              {r.map((cell, n) => (
                <td key={n} className="py-2">{cell}</td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </motion.table>
      <motion.p {...appear(6)} className="text-soft mt-3 text-xs">Source: example dataset · Period: example · Missing data is not evidence of health.</motion.p>
      <motion.p {...appear(6.6)} className="text-accent-bright mt-2 flex items-center gap-2 text-sm font-bold">
        <Lock aria-hidden className="size-4" /> Read-only query
      </motion.p>
    </div>
  );
}

function WoundDemo() {
  return (
    <div className={frame}>
      {/* An abstract scan area: no wound picture is shown. */}
      <div aria-hidden className="relative grid h-28 place-items-center overflow-hidden rounded-xl bg-[linear-gradient(rgb(45_212_191/0.18)_1px,transparent_1px),linear-gradient(90deg,rgb(45_212_191/0.18)_1px,transparent_1px)] [background-size:18px_18px]">
        <ScanLine className="size-14 text-teal-300" strokeWidth={1.2} />
        <motion.span className="absolute inset-x-0 h-1 bg-teal-300 shadow-[0_0_18px_#2dd4bf] motion-reduce:hidden" initial={{ top: "0%" }} animate={{ top: ["0%", "96%", "0%"] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {["Tissue", "Edges", "Surrounding skin", "Exudate"].map((item, i) => (
          <motion.li key={item} {...appear(i, 0.5)} className="rounded-xl border border-teal-300/35 bg-teal-400/10 p-2.5 text-sm">
            <span className="block font-bold">{item}</span>
            <span className="text-muted text-xs">Observation field</span>
          </motion.li>
        ))}
      </ul>
      <motion.p {...appear(4.6, 0.5)} className="mt-3 flex items-start gap-2 text-sm font-bold text-amber-300">
        <CircleHelp aria-hidden className="mt-0.5 size-4 shrink-0" /> Size: not established from a photo alone. For qualified review.
      </motion.p>
    </div>
  );
}

/** The page's own routing rule, as a toy the visitor can try. */
function DenialDemo() {
  const [confidence, setConfidence] = useState(0.62);
  const [large, setLarge] = useState(false);
  const [appeal, setAppeal] = useState(false);
  const reasons = [confidence < 0.7 && "confidence is below 0.70", large && "it is a large-dollar claim", appeal && "it is an appeal or write-off"].filter(Boolean) as string[];
  const review = reasons.length > 0;

  return (
    <div className={frame}>
      <p className="text-sm font-bold">Try the review rule</p>
      <label className="mt-3 block text-sm">
        <span className="flex justify-between">
          <span>Confidence</span>
          <span className="font-mono font-bold text-amber-300">{confidence.toFixed(2)}</span>
        </span>
        <input type="range" min={0} max={1} step={0.01} value={confidence} onChange={(e) => setConfidence(Number(e.target.value))} className="mt-2 w-full cursor-pointer accent-amber-400" />
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        {[
          { label: "Large-dollar claim", on: large, set: setLarge },
          { label: "Appeal or write-off", on: appeal, set: setAppeal },
        ].map((t) => (
          <button key={t.label} type="button" aria-pressed={t.on} onClick={() => t.set(!t.on)} className={cn("cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold", t.on ? "border-amber-300 bg-amber-300 text-slate-950" : "border-white/25 hover:bg-white/10")}>
            {t.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className={cn("mt-4 rounded-xl border-2 p-3 transition-colors", review ? "border-amber-300 bg-amber-300/15" : "border-cyan-300/60 bg-cyan-400/10")}>
        <p className="flex items-center gap-2 font-extrabold">
          <UserCheck aria-hidden className="size-5 shrink-0" />
          {review ? "Sent to human review" : "Suggested next step for billing staff"}
        </p>
        <p className="text-soft mt-1 text-sm">{review ? `Because ${reasons.join(" and ")}.` : "Billing staff still make the final decision."}</p>
      </div>
    </div>
  );
}
