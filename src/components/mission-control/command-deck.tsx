"use client";

// "Command deck" (custom, illustrative): the six dashboard capabilities as one connected
// demo. Hold to launch, approve as the human in the loop, and watch the workforce react.
// Everything runs in the browser; nothing is sent anywhere.
import { Activity, Check, Eye, PencilLine, Rocket, RotateCcw, ShieldCheck, UserCheck, X, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { agentImage, managers, workforce } from "@/data/workforce";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Phase = "ready" | "waiting" | "running" | "done" | "rejected";

/** The teams whose access the visitor can switch on and off. */
const teams = ["hadley", "sitterson", "holden", "jules", "harbinger", "marty"];
const HOLD_MS = 1200;
const RUN_MS = 3200;

const status: Record<Phase, { text: string; color: string }> = {
  ready: { text: "Ready to launch", color: "text-accent-soft" },
  waiting: { text: "Waiting for your approval", color: "text-amber-300" },
  running: { text: "Workflow running", color: "text-emerald-300" },
  done: { text: "Workflow complete", color: "text-emerald-300" },
  rejected: { text: "Workflow stopped by you", color: "text-risk" },
};

/** Newest first, five at most. */
const addLine = (lines: { id: number; text: string }[], text: string) => [{ id: lines[0].id + 1, text }, ...lines].slice(0, 5);

export function CommandDeck() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [allowed, setAllowed] = useState<string[]>(["hadley", "sitterson", "holden", "jules"]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState("holden");
  const [pinned, setPinned] = useState<string[]>([]);
  const [log, setLog] = useState([{ id: 0, text: "Dashboard ready." }]);
  const [wave, setWave] = useState(0);

  const nameOf = (id: string) => names[id]?.trim() || workforce.find((a) => a.id === id)?.name || id;
  const note = (text: string) => setLog((lines) => addLine(lines, text));

  const launch = () => {
    setPhase("waiting");
    setWave((w) => w + 1);
    note("Workflow launched. Paused for a human decision.");
  };

  const decide = (approved: boolean) => {
    setPhase(approved ? "running" : "rejected");
    if (approved) setWave((w) => w + 1);
    note(approved ? `You approved. ${allowed.length} ${allowed.length === 1 ? "agent" : "agents"} started work.` : "You rejected the request. No agent started.");
  };

  useEffect(() => {
    if (phase !== "running") return;
    const timer = setTimeout(() => {
      setPhase("done");
      setLog((lines) => addLine(lines, "Workflow complete."));
    }, RUN_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const toggle = (id: string) => {
    const on = allowed.includes(id);
    setAllowed(on ? allowed.filter((a) => a !== id) : [...allowed, id]);
    note(`Access ${on ? "removed from" : "granted to"} ${nameOf(id)}.`);
  };

  const involved = phase === "running" || phase === "done";
  const ordered = [...pinned, ...managers.map((a) => a.id).filter((id) => !pinned.includes(id))];
  const busy = phase === "running";

  return (
    <section id="command" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <SectionHeading
        eyebrow="One Dashboard"
        title="Monitor, govern, and launch —"
        accent="all from one place."
        description="Mission Control gives leadership complete command of the AI workforce: see what every agent is doing, set the rules they operate under, and kick off work — without leaving the hub. It keeps your whole workforce organized, connected, and governed."
      />

      <div className="relative mt-14">
        <p role="status" className="mb-5 text-center">
          <span className="text-muted mr-2 text-sm">Try it: switch access, hold to launch, then decide.</span>
          <span className={cn("text-lg font-bold", status[phase].color)}>{status[phase].text}</span>
        </p>

        {/* Shockwave across the deck on launch and approval. */}
        {wave > 0 && (
          <motion.span
            key={wave}
            aria-hidden
            initial={{ opacity: 0.9, scale: 0 }}
            animate={{ opacity: 0, scale: 9 }}
            transition={{ duration: 1.3, ease: "easeOut" }}
            className="border-accent-bright pointer-events-none absolute top-1/2 left-1/2 z-20 -mt-24 -ml-24 size-48 rounded-full border-2 shadow-[0_0_60px_#22d3ee] motion-reduce:hidden"
          />
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Panel icon={ShieldCheck} title="Govern access & behavior" hint="Choose who may run this workflow.">
            <ul className="space-y-2">
              {teams.map((id) => {
                const on = allowed.includes(id);
                const role = workforce.find((a) => a.id === id)?.role;
                return (
                  <li key={id}>
                    <button type="button" role="switch" aria-checked={on} onClick={() => toggle(id)} disabled={phase === "waiting" || busy} className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-white/5 px-3 py-2 text-left text-sm hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60">
                      <span className="min-w-0 flex-1 truncate">{role}</span>
                      <span aria-hidden className={cn("flex h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors", on ? "bg-accent justify-end" : "justify-start bg-white/15")}>
                        <motion.span layout className="size-5 rounded-full bg-white shadow" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel icon={Rocket} title="Launch AI-powered workflows" hint="Press and hold the button." featured>
            <LaunchButton phase={phase} disabled={allowed.length === 0} onLaunch={launch} onReset={() => setPhase("ready")} />
            <p className="text-muted mt-4 text-center text-xs">
              {allowed.length === 0 ? "Grant access to at least one agent first." : `${allowed.length} of ${teams.length} teams have access.`}
            </p>
          </Panel>

          <Panel icon={UserCheck} title="Human-in-the-loop controls" hint="In this demo, nothing runs until you say yes." alert={phase === "waiting"}>
            <div className="flex min-h-56 flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {phase === "waiting" ? (
                  <motion.div key="ask" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="w-full">
                    <p className="text-2xl font-bold">Approval needed</p>
                    <p className="text-body mt-2 text-sm">An example workflow wants to start.</p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <button type="button" onClick={() => decide(true)} className="text-ink flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-300 py-3 font-bold shadow-[0_0_28px_rgb(110_231_183/0.5)] hover:-translate-y-0.5">
                        <Check aria-hidden className="size-5" /> Approve
                      </button>
                      <button type="button" onClick={() => decide(false)} className="border-risk text-risk flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 py-3 font-bold hover:bg-red-500/10">
                        <X aria-hidden className="size-5" /> Reject
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key={phase} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <span className="text-muted mx-auto grid size-16 place-items-center rounded-full border border-dashed border-white/30">
                      <UserCheck aria-hidden className="size-7" />
                    </span>
                    <p className="text-muted mt-3 text-sm">{phase === "ready" ? "No requests waiting." : phase === "rejected" ? "You rejected the request." : "You approved the request."}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Panel>

          <Panel icon={Activity} title="Monitor agent activity" hint="What happened, newest first.">
            <div aria-hidden className="flex h-16 items-end gap-1">
              {Array.from({ length: 24 }, (_, i) => (
                <span
                  key={i}
                  className={cn("animate-bars h-full flex-1 origin-bottom rounded-t-sm transition-colors", busy ? "bg-emerald-300" : phase === "waiting" ? "bg-amber-300/60" : "bg-accent/35")}
                  style={{ animationDelay: `${-((i * 7) % 11) * 0.13}s`, animationDuration: busy ? "0.45s" : "1.8s" }}
                />
              ))}
            </div>
            <ul aria-label="Activity log" className="mt-3 h-32 space-y-1.5 overflow-hidden font-mono text-xs">
              <AnimatePresence initial={false}>
                {log.map((line, i) => (
                  <motion.li layout key={line.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1 - i * 0.17, x: 0 }} className="text-soft">
                    <span aria-hidden className="text-accent">› </span>
                    {line.text}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </Panel>

          <Panel icon={Eye} title="Complete workforce visibility" hint="Every agent and its state.">
            <ul className="grid grid-cols-4 gap-2.5">
              {ordered.map((id) => {
                const working = involved && allowed.includes(id);
                const waiting = phase === "waiting" && allowed.includes(id);
                const state = working ? (busy ? "Working" : "Done") : waiting ? "Waiting" : teams.includes(id) && !allowed.includes(id) ? "No access" : "Idle";
                return (
                  <motion.li layout key={id} title={`${nameOf(id)}: ${state}`} className="flex flex-col items-center">
                    <span className={cn("relative rounded-full ring-2 transition", working ? "ring-emerald-300 shadow-[0_0_18px_rgb(110_231_183/0.8)]" : waiting ? "ring-amber-300" : state === "No access" ? "ring-red-400/70 grayscale" : "ring-white/15")}>
                      <Image src={agentImage(id)} alt="" width={44} height={44} className={cn("size-11 rounded-full", state === "No access" && "opacity-45")} />
                      {working && busy && <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-emerald-300 motion-reduce:hidden" />}
                    </span>
                    <span className="mt-1 w-full truncate text-center text-[10px]">{nameOf(id)}</span>
                    <span className="sr-only">{state}</span>
                  </motion.li>
                );
              })}
            </ul>
          </Panel>

          <Panel icon={PencilLine} title="Rename & organize agents" hint="Changes show up across the deck.">
            <label className="block text-xs font-semibold">
              Agent
              <select value={editing} onChange={(e) => setEditing(e.target.value)} className="bg-ink mt-1.5 w-full rounded-xl border border-white/20 px-3 py-2.5 text-sm font-normal">
                {managers.map((a) => (
                  <option key={a.id} value={a.id}>{`${a.name} · ${a.role}`}</option>
                ))}
              </select>
            </label>
            <label className="mt-3 block text-xs font-semibold">
              New name
              <input
                type="text"
                value={names[editing] ?? ""}
                maxLength={18}
                autoComplete="off"
                placeholder={managers.find((a) => a.id === editing)?.name}
                onChange={(e) => setNames({ ...names, [editing]: e.target.value })}
                className="bg-ink focus:border-accent mt-1.5 w-full rounded-xl border border-white/20 px-3 py-2.5 text-sm font-normal focus-visible:outline-hidden! focus:shadow-[0_0_0_3px_rgb(34_211_238/0.3)]"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setPinned((list) => [editing, ...list.filter((id) => id !== editing)]);
                note(`${nameOf(editing)} moved to the front.`);
              }}
              className="glass mt-4 w-full cursor-pointer rounded-xl py-2.5 text-sm font-semibold hover:bg-white/10"
            >
              Move to the front of the workforce
            </button>
          </Panel>
        </div>
        <p className="text-muted mt-5 text-center text-xs">Illustrative demo with example behavior. It is not connected to a real system, and nothing you type is saved or sent.</p>
      </div>
    </section>
  );
}

function Panel({ icon: Icon, title, hint, featured, alert, children }: { icon: LucideIcon; title: string; hint: string; featured?: boolean; alert?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("glass rounded-3xl p-5 transition-shadow", featured && "beam-border", alert && "shadow-[0_0_0_2px_#fcd34d,0_0_50px_rgb(252_211_77/0.35)]")}>
      <div className="mb-4 flex items-center gap-3">
        <span className="bg-accent/15 text-accent grid size-11 shrink-0 place-items-center rounded-xl">
          <Icon aria-hidden className="size-5" />
        </span>
        <div>
          <h3 className="leading-tight font-bold">{title}</h3>
          <p className="text-muted text-xs">{hint}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function LaunchButton({ phase, disabled, onLaunch, onReset }: { phase: Phase; disabled: boolean; onLaunch: () => void; onReset: () => void }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduceMotion = usePrefersReducedMotion();
  const finished = phase === "done" || phase === "rejected";
  const idle = phase === "ready" && !disabled;

  const cancel = () => {
    clearTimeout(timer.current);
    setHolding(false);
  };
  const start = () => {
    if (!idle) return;
    setHolding(true);
    timer.current = setTimeout(() => {
      setHolding(false);
      onLaunch();
    }, HOLD_MS);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const label = finished ? "Run again" : phase === "waiting" ? "On hold" : phase === "running" ? "Running" : holding ? "Keep holding" : "Hold to launch";

  return (
    <div className="grid min-h-56 place-items-center">
      <button
        type="button"
        disabled={!finished && !idle}
        onPointerDown={start}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={(e) => e.preventDefault()}
        // Keyboard and screen-reader activation (no pointer) launches straight away.
        onClick={(e) => {
          if (finished) onReset();
          else if (idle && e.detail === 0) onLaunch();
        }}
        className="group/launch relative grid size-48 cursor-pointer touch-none place-items-center rounded-full select-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="5" />
          <motion.circle
            cx="50" cy="50" r="46" fill="none" stroke="#73fdff" strokeWidth="5" strokeLinecap="round"
            initial={false}
            animate={{ pathLength: holding || phase === "waiting" || phase === "running" ? 1 : 0, opacity: holding || phase === "waiting" || phase === "running" ? 1 : 0 }}
            transition={{ duration: holding && !reduceMotion ? HOLD_MS / 1000 : 0.25, ease: "linear" }}
            className="drop-shadow-[0_0_4px_#22d3ee]"
          />
        </svg>
        <span className={cn("from-sky-cta to-cyan-cta flex size-36 flex-col items-center justify-center gap-2 rounded-full bg-gradient-to-br text-center font-bold shadow-[0_0_50px_rgb(14_165_233/0.7),inset_0_-8px_18px_rgb(0_0_0/0.3)] transition-transform", holding ? "scale-92" : "group-enabled/launch:group-hover/launch:scale-105")}>
          {finished ? <RotateCcw aria-hidden className="size-9" /> : <Rocket aria-hidden className={cn("size-9", holding && "animate-jitter")} />}
          {label}
        </span>
      </button>
    </div>
  );
}
