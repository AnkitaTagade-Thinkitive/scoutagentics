import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Benefits } from "@/components/promise/benefits";
import { Compliance } from "@/components/promise/compliance";
import { Engine } from "@/components/promise/engine";
import { Fleet } from "@/components/promise/fleet";
import { Foundation } from "@/components/promise/foundation";
import { PromiseCta } from "@/components/promise/promise-cta";
import { PromiseHero } from "@/components/promise/promise-hero";
import { PromiseInsights, PromiseProof } from "@/components/promise/promise-stories";
import { WhyCube } from "@/components/promise/why-cube";

export const metadata: Metadata = {
  title: "Promise Theory Engine | Scout AI Platform",
  description:
    "Explore Promise Theory with Scout. The only agentic AI platform using Promise Theory for reliability, governance, and autonomous decision integrity.",
};

export default function PromiseTheoryPage() {
  return (
    <PageShell>
      <PromiseHero />
      <Foundation />
      <Engine />
      <WhyCube />
      <Compliance />
      <Benefits />
      <Fleet />
      <PromiseCta />
      <PromiseInsights />
      <PromiseProof />
    </PageShell>
  );
}
