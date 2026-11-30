import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { AgentDoors } from "@/components/mission-control/agent-doors";
import { CommandDeck } from "@/components/mission-control/command-deck";
import { McCta } from "@/components/mission-control/mc-cta";
import { McHero } from "@/components/mission-control/mc-hero";
import { McInsights, McProof } from "@/components/mission-control/mc-stories";
import { ThreeViews } from "@/components/mission-control/three-views";

export const metadata: Metadata = {
  title: "Mission Control See Your Entire AI Workforce | Scout",
  description:
    "Mission Control is the operational hub for your entire AI — a live view of every agent, how they're organized, and how they collaborate.",
};

export default function MissionControlPage() {
  return (
    <PageShell>
      <McHero />
      <ThreeViews />
      <AgentDoors />
      <CommandDeck />
      <McInsights />
      <McProof />
      <McCta />
    </PageShell>
  );
}
