"use client";

// "Every agent is a doorway" (custom): choose an agent and a pair of 3D doors swings open
// onto a chat window. The conversation is a labelled preview and connects to nothing.
import { ArrowRight, Bot, MessagesSquare, SendHorizontal } from "lucide-react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { agentImage, OPEN_AGENT_EVENT, workforce } from "@/data/workforce";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/** Example questions, one per agent. The first three echo examples in the page copy. */
const questions: Record<string, string> = {
  jules: "I have an HR question. Can you help?",
  sitterson: "Can you help me check our spend?",
  holden: "Help me dig into an incident.",
  director: "What is my team working on?",
  hadley: "I have a question about sales.",
  dana: "I have a question about marketing.",
  curt: "I have a question about our product.",
  phoebe: "I have a question about our EHR.",
  wendy: "Help me understand a business report.",
  ronald: "I have a question about a project plan.",
  truman: "I need help with a special project.",
  harbinger: "I have a compliance question.",
  marty: "I have a question about IT development.",
};

const SWING_MS = 650;
const START = "jules";

export function AgentDoors() {
  const stageRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const seen = useInView(stageRef, { once: true, amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const [picked, setPicked] = useState(START);
  /** The agent on the doors and in the room: it only changes while the doors are shut. */
  const [shown, setShown] = useState(START);
  const [shut, setShut] = useState(false);

  const choose = (id: string) => {
    setPicked(id);
    clearTimeout(timer.current);
    if (reduceMotion) return setShown(id);
    setShut(true);
    timer.current = setTimeout(() => {
      setShown(id);
      setShut(false);
    }, SWING_MS);
  };

  const chooseRef = useRef(choose);
  useEffect(() => {
    chooseRef.current = choose;
  });
  useEffect(() => {
    const onOpen = (e: Event) => chooseRef.current((e as CustomEvent<string>).detail);
    window.addEventListener(OPEN_AGENT_EVENT, onOpen);
    return () => {
      window.removeEventListener(OPEN_AGENT_EVENT, onOpen);
      clearTimeout(timer.current);
    };
  }, []);

  const agent = workforce.find((a) => a.id === shown) ?? workforce[0];
  const open = (seen || reduceMotion) && !shut;

  return (
    <section id="chat" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Conversational</p>
          <h2 className="mt-4 text-3xl sm:text-[2.75rem] leading-[1.04] font-extrabold tracking-tight">
            Click an agent. <span className={cn(gradientText, "block")}>Ask away.</span>
          </h2>
          <p className="text-body mt-6 text-base leading-relaxed sm:text-lg">
            Every agent is a doorway. Click your HR manager to ask an HR question, your FinOps agent to check spend, or your SRE agent to dig into an incident. Agents are fully customizable — add your own and configure them for your teams — so end users can simply click and chat.
          </p>
          <a href="#agent-doors" className="text-accent-bright mt-6 inline-flex items-center gap-2 font-semibold hover:underline">
            See what you can run <ArrowRight aria-hidden className="size-4" />
          </a>
          <figure className="mt-10 max-w-sm -rotate-2 overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_60px_rgb(0_0_0/0.5)] transition-transform duration-500 hover:rotate-0">
            <Image src="/images/mission-control/agentchat.webp" alt="Agent Chat panel in Mission Control offering Model Chat and Agent Chat modes" width={579} height={495} className="h-auto w-full" />
          </figure>
        </Reveal>

        <div id="agent-doors" className="scroll-mt-28">
          <div ref={stageRef} className="relative h-[500px] overflow-hidden rounded-t-[140px] rounded-b-3xl border-2 border-cyan-300/50 shadow-[0_0_90px_rgb(34_211_238/0.3)] [perspective:1400px] sm:rounded-t-[220px]">
            {/* The room behind the doors */}
            <div className="from-brand/60 to-ink absolute inset-0 flex flex-col bg-gradient-to-b px-4 pt-14 pb-4 sm:px-8">
              <div className="flex flex-col items-center text-center">
                <Image src={agentImage(agent.id)} alt="" width={80} height={80} className="size-20 rounded-full shadow-[0_0_0_3px_#73fdff,0_0_40px_#22d3ee]" />
                <p className="mt-3 text-xl leading-tight font-bold">{agent.name}</p>
                <p className="text-accent-soft text-xs tracking-[0.16em] uppercase">{agent.role}</p>
              </div>
              <div className="mx-auto mt-4 flex gap-1 rounded-full bg-black/30 p-1 text-xs font-semibold" aria-label="Chat modes">
                <span title="Direct conversation with the latest AI models" className="text-muted flex items-center gap-1.5 rounded-full px-3 py-1.5">
                  <MessagesSquare aria-hidden className="size-3.5" /> Model Chat
                </span>
                <span title="Talk to your custom Agents" className="bg-accent text-ink flex items-center gap-1.5 rounded-full px-3 py-1.5">
                  <Bot aria-hidden className="size-3.5" /> Agent Chat
                </span>
              </div>
              <div aria-live="polite" className="mt-4 flex flex-1 flex-col justify-end gap-3 text-sm sm:text-base">
                {/* The key restarts the exchange each time a different agent's doors open. */}
                <motion.p key={`q-${agent.id}-${open}`} initial={{ opacity: 0, x: 40 }} animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }} transition={{ delay: 0.55 }} className="from-sky-cta to-cyan-cta ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r px-4 py-2.5">
                  {questions[agent.id]}
                </motion.p>
                <motion.p key={`a-${agent.id}-${open}`} initial={{ opacity: 0, x: -40 }} animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }} transition={{ delay: 1.25 }} className="glass max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-2.5">
                  {`I'm ${agent.name}, your ${agent.role} agent. In Mission Control, my answer appears here.`}
                </motion.p>
              </div>
              <div aria-hidden className="text-muted mt-4 flex items-center justify-between rounded-full border border-white/15 bg-black/30 py-2 pr-2 pl-4 text-sm">
                Message {agent.name}…
                <span className="bg-accent/20 text-accent grid size-8 place-items-center rounded-full"><SendHorizontal className="size-4" /></span>
              </div>
            </div>

            {(["left", "right"] as const).map((side) => (
              <motion.div
                key={side}
                aria-hidden
                initial={false}
                animate={{ rotateY: open ? (side === "left" ? -102 : 102) : 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: SWING_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
                className={cn(
                  "pointer-events-none absolute inset-y-0 z-10 w-1/2 overflow-hidden border-cyan-300/60 bg-[linear-gradient(160deg,#0c6983,#09222e_55%,#06141e)]",
                  side === "left" ? "left-0 origin-left border-r" : "right-0 origin-right border-l",
                )}
              >
                {/* Each door carries one half of the same portrait and name. */}
                <div className={cn("absolute inset-y-0 flex w-[200%] flex-col items-center justify-center", side === "left" ? "left-0" : "right-0")}>
                  <Image src={agentImage(agent.id)} alt="" width={208} height={208} className="size-44 rounded-full shadow-[0_0_0_4px_rgb(115_253_255/0.5),0_0_60px_rgb(34_211_238/0.6)] sm:size-52" />
                  <p className="mt-6 text-3xl font-extrabold whitespace-nowrap">{agent.name}</p>
                  <p className="text-accent-soft mt-1 text-sm tracking-[0.2em] whitespace-nowrap uppercase">{agent.role}</p>
                </div>
                <span className={cn("bg-accent-bright absolute top-1/2 h-14 w-1.5 -translate-y-1/2 rounded-full shadow-[0_0_14px_#73fdff]", side === "left" ? "right-3" : "left-3")} />
              </motion.div>
            ))}
          </div>

          <p className="text-muted mt-3 text-center text-xs">Illustrative preview — example questions, not connected to a live agent.</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
            {workforce.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => choose(a.id)}
                  aria-pressed={picked === a.id}
                  aria-label={`Open ${a.name}, ${a.role}`}
                  title={`${a.name} · ${a.role}`}
                  className={cn("block cursor-pointer rounded-full transition", picked === a.id ? "-translate-y-1.5 shadow-[0_0_0_3px_#73fdff,0_0_24px_#22d3ee]" : "opacity-70 hover:-translate-y-1 hover:opacity-100")}
                >
                  <Image src={agentImage(a.id)} alt="" width={48} height={48} className="size-12 rounded-full" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
