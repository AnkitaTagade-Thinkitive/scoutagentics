import type { Metadata } from "next";
import { DocExplorer, type DocGroup } from "@/components/documentation/doc-explorer";
import { renderDoc, type DocNode } from "@/components/documentation/doc-content";
import { gradientText } from "@/components/home/section-heading";
import { PageShell } from "@/components/layout/page-shell";
import { Aurora } from "@/components/ui/aurora";
import doc from "@/data/documentation.json";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Scout Documentation | Technical Guides & API Reference",
  description:
    "Complete technical documentation, guides, and API reference for Scout. Learn how to monitor, optimize, and maintain your infrastructure reliability.",
};

const groups: DocGroup[] = doc.groups;
const places = new Map(groups.flatMap((g) => g.items.map((i) => [i.id, { label: i.label, group: g.title }] as const)));
const entries = doc.sections.map((s) => ({ id: s.id, text: s.text, ...places.get(s.id)! }));
const sections = Object.fromEntries(doc.sections.map((s) => [s.id, renderDoc(s.content as DocNode[])]));

export default function DocumentationPage() {
  return (
    <PageShell>
      <style>{`@keyframes doc-in { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: none } }`}</style>
      <header className="relative overflow-hidden px-6 pt-32 pb-14 text-center lg:pt-40">
        <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(#000_55%,transparent)]">
          <Aurora />
          <div className="absolute inset-0 [background-image:linear-gradient(rgb(115_253_255/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.12)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_72%)]" />
        </div>
        <div className="animate-rise relative mx-auto max-w-4xl">
          <h1 className={cn(gradientText,"pb-2 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.1] font-extrabold tracking-tight text-balance")}>Scout Platform Documentation</h1>
          <p className="text-soft mx-auto mt-4 max-w-2xl text-lg leading-relaxed">
            Complete technical documentation, guides, and API reference for Scout. Learn how to monitor, optimize, and maintain your infrastructure reliability.
          </p>
        </div>
      </header>
      <DocExplorer groups={groups} entries={entries} sections={sections} />
    </PageShell>
  );
}
