"use client";

// shadcn/ui-style accordion on Radix primitives.
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { SectionHeading } from "./section-heading";

export function Faq({
  items = faqs,
  description = "Get answers to common questions about Scout, our AI agents, and the agentic transformation platform.",
}: {
  items?: { question: string; answer: string }[];
  description?: string;
}) {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        eyebrow="Frequently Asked Questions"
        title="Everything You Need to"
        accent="Know"
        description={description}
      />
      <Accordion.Root type="single" collapsible className="mt-12 space-y-3">
        {items.map((f) => (
          <Accordion.Item
            key={f.question}
            value={f.question}
            className="glass data-[state=open]:bg-brand/25 rounded-2xl transition-colors"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-6 py-4.5 text-left font-medium">
                {f.question}
                <Plus aria-hidden className="text-accent size-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden">
              <p className="text-soft px-6 pb-5 leading-relaxed">{f.answer}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
