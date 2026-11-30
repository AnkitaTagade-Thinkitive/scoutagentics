/** The four agents, worded as on the live page. */
import { Camera, ChartColumn, Database, FileText, type LucideIcon } from "lucide-react";

export type HealthAgent = {
  id: string;
  name: string;
  short: string;
  eyebrow: string;
  lead: string;
  inputs: string;
  outputs: string;
  capabilities: string[];
  guardrails: string[];
  icon: LucideIcon;
  color: string;
};

export const agents: HealthAgent[] = [
  {
    id: "aiscriber",
    name: "AIScriber",
    short: "Clinical documentation",
    eyebrow: "AI clinical documentation from encounter transcripts",
    lead: "Turns encounter transcripts into draft SOAP notes for clinician review.",
    inputs: "Supplied encounter transcripts, including those from Amazon Transcribe Medical.",
    outputs: "Draft notes in Subjective, Objective, Assessment, and Plan sections, with Quality Notes and suggested ICD-10 codes.",
    capabilities: [
      "Separates patient-reported information from provider observations.",
      "Captures stated medication changes.",
      "Flags missing or contradictory details.",
      "Identifies documentation gaps and uncertain transcript segments.",
      "Produces structured output for integration planning.",
    ],
    guardrails: [
      "Suggested ICD-10 codes rely only on explicitly documented diagnoses and need professional review.",
      "Does not guess unnamed drugs or assign vague “unspecified” codes when laterality or severity is missing.",
      "Clinicians verify and sign the final note.",
    ],
    icon: FileText,
    color: "#818cf8",
  },
  {
    id: "aria",
    name: "Aria",
    short: "Clinical data questions",
    eyebrow: "Ask clinical data questions in plain English",
    lead: "Lets authorized teams find answers in connected clinical databases.",
    inputs: "Plain-English questions and connected data sources.",
    outputs: "Answers with supporting tables and source references.",
    capabilities: [
      "Retrieves information from connected sources.",
      "Explores population counts, trends, and summaries.",
      "Shows reporting periods and data sources.",
      "Identifies missing or incomplete records.",
    ],
    guardrails: [
      "Uses read-only queries and never modifies patient records.",
      "Does not recommend diagnoses or treatments.",
      "Treats “no records found” as absence of data, not as evidence of health.",
      "Database compatibility is confirmed during solution planning.",
    ],
    icon: Database,
    color: "#22d3ee",
  },
  {
    id: "wound",
    name: "Wound Assessment Assistant",
    short: "Structured wound documentation",
    eyebrow: "Structured wound documentation support",
    lead: "Creates consistent wound documentation across clinicians and care settings.",
    inputs: "Wound images and/or clinician observations.",
    outputs: "Structured draft for qualified review: wound type, approximate size, possible infection signs, healing stage, and evaluation frameworks (Wagner, Braden risk context, COLOR).",
    capabilities: [
      "Organizes observations on tissue, edges, surrounding skin, and exudate.",
      "Highlights uncertainty and documentation gaps.",
      "Flags warning signs that may need prompt in-person attention.",
      "Supports telehealth, home health, post-acute, and wound care teams.",
    ],
    guardrails: [
      "Offers documentation and education only, not a definitive diagnosis or treatment plan.",
      "Photographs alone do not establish precise measurements.",
    ],
    icon: Camera,
    color: "#2dd4bf",
  },
  {
    id: "denial",
    name: "Denial Management Agent",
    short: "Denied-claim review",
    eyebrow: "AI support for denied-claim review",
    lead: "Gives revenue cycle teams a structured starting point for denied claims.",
    inputs: "Exported claims data and remittance information, including CARC/RARC codes.",
    outputs: "Suggested next steps (resubmission, appeal, write-off, or additional information review), proposed corrections, and deadline risk notes.",
    capabilities: ["Identifies missing data and proposed corrections.", "Prioritizes claims by billed amount and estimated deadline risk."],
    guardrails: [
      "Sends low-confidence claims (below 0.70), large-dollar claims, and all appeals or write-offs to human review.",
      "Billing staff verify payer deadlines and eligibility.",
      "Identified amounts are not guaranteed recoveries.",
      "Does not submit claims or appeals.",
    ],
    icon: ChartColumn,
    color: "#fbbf24",
  },
];
