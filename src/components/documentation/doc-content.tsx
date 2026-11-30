// Turns the converted documentation tree into styled elements. Styling hangs off the class
// names used on the live page; no HTML string is injected.
import { BookOpen, ChevronDown, Info, Lightbulb } from "lucide-react";
import { createElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ZoomImage } from "./zoom-image";

export type DocNode = string | { t: string; c?: string; id?: string; href?: string; src?: string; alt?: string; w?: number; h?: number; ch?: DocNode[] };

/** Looked up by class name first, then by tag. */
const byClass: Record<string, string> = {
  "doc-title-major": "mt-2 mb-5 text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl",
  lead: "text-soft mb-6 text-lg leading-relaxed",
  "doc-term": "font-bold text-white",
  "styled-list": "my-4 space-y-2.5 [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:top-[0.7em] [&>li]:before:left-1 [&>li]:before:size-2 [&>li]:before:rounded-full [&>li]:before:bg-cyan-300 [&>li]:before:shadow-[0_0_10px_#22d3ee]",
  "styled-list-num": "my-4 list-decimal space-y-2.5 pl-6 marker:font-bold marker:text-cyan-300",
  row: "my-5 grid gap-4 sm:grid-cols-2",
  "feature-card": "h-full rounded-2xl border border-cyan-300/25 bg-[linear-gradient(150deg,rgb(34_211_238/0.12),rgb(255_255_255/0.02))] p-5 transition hover:-translate-y-1 hover:border-cyan-300/70 hover:shadow-[0_18px_40px_rgb(34_211_238/0.18)]",
  "card-mini-title": "mb-2 text-lg font-bold text-white",
  "card-stack": "my-5 space-y-4",
  "info-card": "rounded-2xl border border-white/12 bg-white/[0.04] p-5",
  "img-placeholder": "my-6 rounded-2xl border border-cyan-300/30 bg-[#04141d] p-2.5 shadow-[0_24px_60px_rgb(0_0_0/0.45),0_0_40px_rgb(34_211_238/0.14)]",
  "img-caption": "text-muted mt-2 block text-center text-sm",
  "meta-table": "my-6 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03]",
  "meta-label": "text-accent w-36 px-4 py-3 text-sm font-bold",
  "faq-list": "mt-3 space-y-2.5",
};

const byTag: Record<string, string> = {
  h2: "mt-2 mb-5 text-2xl leading-tight font-extrabold sm:text-3xl",
  h3: "mt-9 mb-3 text-xl leading-snug font-bold sm:text-2xl",
  h4: "text-accent-soft mt-7 mb-2 text-lg font-bold",
  h5: "mt-5 mb-2 font-bold text-white",
  p: "my-3 leading-relaxed",
  ul: "my-3 list-disc space-y-1.5 pl-5 marker:text-cyan-300",
  ol: "my-3 list-decimal space-y-1.5 pl-5",
  li: "leading-relaxed",
  code: "rounded-md border border-cyan-300/25 bg-black/40 px-1.5 py-0.5 font-mono text-[0.86em] [overflow-wrap:anywhere] text-cyan-200",
  a: "text-accent-bright font-semibold underline underline-offset-4",
  thead: "bg-cyan-400/12",
  tr: "border-b border-white/10 last:border-0 [tbody_&]:hover:bg-white/[0.04]",
  th: "px-4 py-3 text-left text-xs font-bold tracking-wider text-cyan-100 uppercase",
  td: "px-4 py-3 align-top text-sm leading-relaxed",
};

const callouts: Record<string, { icon: typeof Info; box: string; color: string }> = {
  "info-box": { icon: BookOpen, box: "border-cyan-300/50 bg-cyan-400/[0.08]", color: "text-cyan-300" },
  "tip-box": { icon: Lightbulb, box: "border-emerald-300/50 bg-emerald-400/[0.08]", color: "text-emerald-300" },
  "note-box": { icon: Info, box: "border-amber-300/50 bg-amber-300/[0.08]", color: "text-amber-300" },
};

export function renderDoc(nodes: DocNode[] | undefined): ReactNode {
  return nodes?.map((node, i) => {
    if (typeof node === "string") return node;
    const classes = node.c?.split(" ") ?? [];

    if (node.t === "img") return <ZoomImage key={i} src={node.src!} alt={node.alt!} width={node.w!} height={node.h!} />;

    const callout = classes.find((c) => c in callouts);
    if (callout) {
      const { icon: Icon, box, color } = callouts[callout];
      return (
        <div key={i} className={cn("my-6 flex gap-4 rounded-2xl border-l-4 p-5", box)}>
          <Icon aria-hidden className={cn("mt-0.5 size-6 shrink-0", color)} />
          <div className="min-w-0 [&_p]:my-1">{renderDoc(node.ch)}</div>
        </div>
      );
    }

    if (node.t === "table") {
      // Wide tables scroll inside their own box instead of stretching the page.
      return (
        <div key={i} tabIndex={0} role="group" aria-label="Table" className={cn("overflow-x-auto", !classes.includes("table-borderless") && "my-5 rounded-2xl border border-white/12 bg-black/20")}>
          <table className="w-full min-w-[26rem] border-collapse">{renderDoc(node.ch)}</table>
        </div>
      );
    }

    if (node.t === "details") {
      return (
        <details key={i} className="group/faq [&>p]:mt-0 [&>p]:px-4 [&>p]:pb-1 rounded-xl border border-white/12 bg-white/[0.03] open:border-cyan-300/50 open:bg-cyan-400/[0.07]">
          {renderDoc(node.ch)}
        </details>
      );
    }
    if (node.t === "summary") {
      return (
        <summary key={i} className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
          <span>{renderDoc(node.ch)}</span>
          <ChevronDown aria-hidden className="text-accent size-5 shrink-0 transition-transform group-open/faq:rotate-180" />
        </summary>
      );
    }

    // Wrapper classes that carry no style of their own pass straight through.
    const styled = classes.map((c) => byClass[c]).filter(Boolean);
    const className = styled.length ? styled.join(" ") : byTag[node.t];
    return createElement(node.t, { key: i, className, id: node.id, href: node.href }, node.ch ? renderDoc(node.ch) : undefined);
  });
}
