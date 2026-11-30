import type { Metadata } from "next";
import { GuideCards } from "@/components/help-guide/guide-cards";
import { GuideHero } from "@/components/help-guide/guide-hero";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Help Guides for Monitoring & AI Features | Scout",
  description:
    "Access Scout support guides, tutorials, and troubleshooting tips for monitoring, alerts, and AI-powered observability features across your IT stack.",
};

export default function HelpGuidePage() {
  return (
    <PageShell>
      <GuideHero />
      <GuideCards />
    </PageShell>
  );
}
