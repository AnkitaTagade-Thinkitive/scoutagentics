import type { Metadata } from "next";
import { CaseLibrary } from "@/components/case-studies/case-library";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Case Studies on AI Monitoring & Observability | Scout",
  description:
    "Explore Scout case studies showcasing real-world AI monitoring, reliability improvements, and observability wins across enterprise IT environments.",
};

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <CaseLibrary />
    </PageShell>
  );
}
