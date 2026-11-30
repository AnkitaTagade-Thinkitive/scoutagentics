import type { Metadata } from "next";
import { Faq } from "@/components/home/faq";
import { PageShell } from "@/components/layout/page-shell";
import { MaskingWall } from "@/components/recodeit/masking-wall";
import { PunchCards } from "@/components/recodeit/punch-cards";
import { RcCta } from "@/components/recodeit/rc-cta";
import { RcHero } from "@/components/recodeit/rc-hero";
import { RcInsights, RcProof } from "@/components/recodeit/rc-stories";
import { recodeItFaqs } from "@/data/recodeit-faqs";

export const metadata: Metadata = {
  title: "RecodeIT — Legacy Application Modernization | Scout",
  description:
    "RecodeIT is Scout's AI-guided platform for legacy application modernization — turning source code into insights, documentation, and architecture maps.",
};

export default function RecodeItPage() {
  return (
    <PageShell>
      <RcHero />
      <PunchCards />
      <MaskingWall />
      <RcInsights />
      <RcProof />
      <RcCta />
      <Faq items={recodeItFaqs} description="Get answers to common questions about RecodeIT, our legacy analysis approach, and how we protect your data." />
    </PageShell>
  );
}
