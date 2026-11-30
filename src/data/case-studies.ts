/**
 * All the cards on the live Case Studies page, extracted from it by script. `topic` is not on the
 * live page: it groups the cards by the family their image file belongs to, for the filter chips.
 *
 * Check on the live site: card 3 (financial services) opens a public safety story, and card 4
 * (manufacturing) opens a healthcare story.
 */
export type CaseStudy = { id: number; title: string; searchTitle: string; alt: string; topic: string; path: string };

export const caseStudies: CaseStudy[] = [
  {
    "id": 1,
    "title": "Scaling Intelligent Observability with Scout and Broadcom NetOps",
    "searchTitle": "Scaling Intelligent Observability with Scout and Broadcom NetOps",
    "alt": "Network reliability",
    "topic": "Observability",
    "path": "/Network%20Reliability-Case-study.html"
  },
  {
    "id": 2,
    "title": "Unifying AI and Observability with Scout and Broadcom NetOps at Coty",
    "searchTitle": "Unifying AI and Observability with Scout and Broadcom NetOps at Coty",
    "alt": "Process efficiency",
    "topic": "Observability",
    "path": "/IT%20Operations-Case-study.html"
  },
  {
    "id": 3,
    "title": "Optimizing Application Performance for a Financial Services Firm",
    "searchTitle": "Optimizing Application Performance for a Financial Services Firm",
    "alt": "Performance enhancement",
    "topic": "Observability",
    "path": "/Application%20Performance-Case-study.html"
  },
  {
    "id": 4,
    "title": "Reducing Downtime for a Manufacturing Company",
    "searchTitle": "Reducing Downtime for a Manufacturing Company",
    "alt": "Reducing interruptions",
    "topic": "Observability",
    "path": "/SecuringHealthcareCaseStudy.html"
  },
  {
    "id": 5,
    "title": "Improving Customer Experience for an E-Commerce Platform",
    "searchTitle": "Improving Customer Experience for an E-Commerce Platform",
    "alt": "Consumers satisfaction",
    "topic": "Observability",
    "path": "/Customer%20Experience-Case-study.html"
  },
  {
    "id": 6,
    "title": "Accelerating Retail MTTR with Scout and Dynatrace",
    "searchTitle": "Accelerating Retail MTTR with Scout and Dynatrace",
    "alt": "Accelerating Retail MTTR",
    "topic": "Observability",
    "path": "/MTTRScoutITAiCaseStudy.html"
  },
  {
    "id": 7,
    "title": "Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk",
    "searchTitle": "Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk",
    "alt": "Application reliability",
    "topic": "Observability",
    "path": "/EliminatingNOCCaseStudy.html"
  },
  {
    "id": 8,
    "title": "Fortune 200 Reliability with Scout + Broadcom NetOps",
    "searchTitle": "Fortune 200 Reliability with Scout + Broadcom NetOps",
    "alt": "Fortune 200 Reliability",
    "topic": "Observability",
    "path": "/Fortune200Reliability.html"
  },
  {
    "id": 9,
    "title": "E-Commerce Reliability Across AWS, Azure & GCP",
    "searchTitle": "E-Commerce Reliability Across AWS, Azure & GCP",
    "alt": "E-Commerce Reliability",
    "topic": "Observability",
    "path": "/ECommerceResilienceCaseStudy.html"
  },
  {
    "id": 10,
    "title": "Automating Incident Response for Global Logistics with Scout and AppNeta",
    "searchTitle": "Automating Incident Response for Global Logistics with Scout and AppNeta",
    "alt": "Automating Incident Response for Global Logistics",
    "topic": "Observability",
    "path": "/GlobalLogisticCaseStudy.html"
  },
  {
    "id": 11,
    "title": "Reducing Downtime by 45% with Predictive Reliability Analytics",
    "searchTitle": "Reducing Downtime by 45% with Predictive Reliability Analytics",
    "alt": "Laptop showing AI-driven reliability and downtime analytics with performance charts and scoring metrics, viewed in a high-tech data center with layered digital network visualizations.",
    "topic": "Reliability Intelligence",
    "path": "/ReliabilityAnalyticsCaseStudy.html"
  },
  {
    "id": 12,
    "title": "Transforming Multi-Cloud Visibility for a Global Retail Enterprise",
    "searchTitle": "Transforming Multi-Cloud Visibility for a Global Retail Enterprise",
    "alt": "Transforming Multi-Cloud Visibility for a Global Retail Enterprise",
    "topic": "Reliability Intelligence",
    "path": "/MultiCloudVisibilityCaseStudy.html"
  },
  {
    "id": 13,
    "title": "Taking Customer Experience to the Next Level with Reliability Intelligence",
    "searchTitle": "Taking Customer Experience to the Next Level with Reliability Intelligence",
    "alt": "Reliability Intelligence",
    "topic": "Reliability Intelligence",
    "path": "/CXReliabilityIntelligenceCaseStudy.html"
  },
  {
    "id": 14,
    "title": "Cutting Monitoring Costs by 30% with a Unified Observability Platform",
    "searchTitle": "Cutting Monitoring Costs by 30% with a Unified Observability Platform",
    "alt": "Unified Observability Platform",
    "topic": "Reliability Intelligence",
    "path": "/unifiedobservabilityplatformcasestudy.html"
  },
  {
    "id": 15,
    "title": "Empowering MSPs to Deliver SLA-Driven Reliability Insights to Clients",
    "searchTitle": "Empowering MSPs to Deliver SLA-Driven Reliability Insights to Clients",
    "alt": "MSPs to Deliver SLA-Driven Reliability",
    "topic": "Reliability Intelligence",
    "path": "/sladrivenreliabilitycasestudy.html"
  },
  {
    "id": 16,
    "title": "Improving IT Reliability Reporting for a Financial Institution",
    "searchTitle": "Improving IT Reliability Reporting for a Financial Institution",
    "alt": "Improving IT Reliability Reporting",
    "topic": "Reliability Intelligence",
    "path": "/itreliabilityreporting.html"
  },
  {
    "id": 17,
    "title": "Achieving Predictive Maintenance in Manufacturing Using AI Observability",
    "searchTitle": "Achieving Predictive Maintenance in Manufacturing Using AI Observability",
    "alt": "Achieving Predictive Maintenance",
    "topic": "Reliability Intelligence",
    "path": "/predictivemaintenancecasestudy.html"
  },
  {
    "id": 18,
    "title": "Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage",
    "searchTitle": "Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage",
    "alt": "Getting Cloud Migration Right",
    "topic": "Reliability Intelligence",
    "path": "/cloudmigrationcasestudy.html"
  },
  {
    "id": 19,
    "title": "Strengthening Business Continuity with Reliability Intelligence Index (RI²)",
    "searchTitle": "Strengthening Business Continuity with Reliability Intelligence Index (RI²)",
    "alt": "Strengthening Business Continuity with Reliability Intelligence Index (RI²)",
    "topic": "Reliability Intelligence",
    "path": "/strengtheningbusinesscasestudy.html"
  },
  {
    "id": 20,
    "title": "From Chaos to Clarity: How a Telecom Giant Simplified IT Operations with AI",
    "searchTitle": "From Chaos to Clarity: How a Telecom Giant Simplified IT Operations with AI",
    "alt": "From Chaos to Clarity",
    "topic": "Reliability Intelligence",
    "path": "/chaostoclaritycasestudy.html"
  },
  {
    "id": 21,
    "title": "How Event Intelligence System Cut Alert Noise by 97%",
    "searchTitle": "How Event Intelligence System Cut Alert Noise by 97%",
    "alt": "How Event Intelligence System Cut Alert Noise by 97%",
    "topic": "Event Intelligence",
    "path": "/eiscutalertcasestudy.html"
  },
  {
    "id": 22,
    "title": "Event Intelligence System: Reduce MTTR for Global NOC",
    "searchTitle": "Event Intelligence System: Reduce MTTR for Global NOC",
    "alt": "Event Intelligence System: Reduce MTTR for Global NOC",
    "topic": "Event Intelligence",
    "path": "/eisreducemttr.html"
  },
  {
    "id": 23,
    "title": "Event Intelligence System Unifies Hybrid Cloud for Major Bank",
    "searchTitle": "Event Intelligence System Unifies Hybrid Cloud for Major Bank",
    "alt": "Event Intelligence System Unifies Hybrid Cloud for Major Bank",
    "topic": "Event Intelligence",
    "path": "/eishybridcloudcasestudy.html"
  },
  {
    "id": 24,
    "title": "Event Intelligence Systems Fix Multi-Vendor Monitoring",
    "searchTitle": "Event Intelligence Systems Fix Multi-Vendor Monitoring",
    "alt": "Event Intelligence Systems Fix Multi-Vendor Monitoring",
    "topic": "Event Intelligence",
    "path": "/eismultivendorcasestudy.html"
  },
  {
    "id": 25,
    "title": "Event Intelligence Systems Ensure Reliability for Retail",
    "searchTitle": "Event Intelligence Systems Ensure Reliability for Retail",
    "alt": "Event Intelligence Systems Ensure Reliability for Retail",
    "topic": "Event Intelligence",
    "path": "/eisreliabilityretailcasestudy.html"
  },
  {
    "id": 26,
    "title": "Agentic AI Event Intelligence System for Telecom NOC",
    "searchTitle": "Agentic AI Event Intelligence System for Telecom NOC",
    "alt": "Agentic AI Event Intelligence System for Telecom NOC",
    "topic": "Event Intelligence",
    "path": "/eistelecomnoccasestudy.html"
  },
  {
    "id": 27,
    "title": "GenAI Event Intelligence Systems Transform Healthcare IT",
    "searchTitle": "GenAI Event Intelligence Systems Transform Healthcare IT",
    "alt": "GenAI Event Intelligence Systems Transform Healthcare IT",
    "topic": "Event Intelligence",
    "path": "/genaieishealthcarecasestudy.html"
  },
  {
    "id": 28,
    "title": "Event Intelligence Systems Prevent Outages for FinTech",
    "searchTitle": "Event Intelligence Systems Prevent Outages for FinTech",
    "alt": "Event Intelligence Systems Prevent Outages for FinTech",
    "topic": "Event Intelligence",
    "path": "/eisfintechcasestudy.html"
  },
  {
    "id": 29,
    "title": "Event Intelligence Systems Drive ROI for Manufacturing",
    "searchTitle": "Event Intelligence Systems Drive ROI for Manufacturing",
    "alt": "Event Intelligence Systems Drive ROI for Manufacturing",
    "topic": "Event Intelligence",
    "path": "/eisroicasestudy.html"
  },
  {
    "id": 30,
    "title": "Event Intelligence Systems: From 50 Tools to One Platform",
    "searchTitle": "Event Intelligence Systems: From 50 Tools to One Platform",
    "alt": "Event Intelligence Systems: From 50 Tools to One Platform",
    "topic": "Event Intelligence",
    "path": "/eistoolstoplatformcasestudy.html"
  },
  {
    "id": 31,
    "title": "Stopping agent drift with Promise Theory governance",
    "searchTitle": "Stopping agent drift with Promise Theory governance",
    "alt": "Stopping agent drift with Promise Theory governance",
    "topic": "Promise Theory",
    "path": "/agentdriftpromisetheorycasestudy.html"
  },
  {
    "id": 32,
    "title": "Preventing deceptive agents with Promise Theory validation",
    "searchTitle": "Preventing deceptive agents with Promise Theory validation",
    "alt": "AI-powered contract management dashboard with robotic hand, digital agreement, and compliance analytics",
    "topic": "Promise Theory",
    "path": "/deceptiveagentspromisetheorycasestudy.html"
  },
  {
    "id": 33,
    "title": "Coordinating Multi-Agents with Promise Theory",
    "searchTitle": "Coordinating Multi-Agents with Promise Theory",
    "alt": "Left: AI agents wired to a single overloaded orchestrator with error warnings. Right: Scout's Promise Engine verifying each agent handoff with a checkmark before work proceeds.",
    "topic": "Promise Theory",
    "path": "/multiagentpromisethoerycasestudy.html"
  },
  {
    "id": 34,
    "title": "Scaling Swarm Agents Using Promise Theory",
    "searchTitle": "Scaling Swarm Agents Using Promise Theory",
    "alt": "Scaling Swarm Agents Using Promise Theory",
    "topic": "Promise Theory",
    "path": "/swarmagentpromisetheorycasestudy.html"
  },
  {
    "id": 35,
    "title": "ISO/IEC 42001 Compliance with Promise Theory",
    "searchTitle": "ISO/IEC 42001 Compliance with Promise Theory",
    "alt": "ISO/IEC 42001 Compliance with Promise Theory",
    "topic": "Promise Theory",
    "path": "/iso42001promisetheorycasestudy.html"
  },
  {
    "id": 36,
    "title": "From Alert Noise to Governed Escalation",
    "searchTitle": "From Alert Noise to Governed Escalation",
    "alt": "From Alert Noise to Governed Escalation",
    "topic": "Promise Theory",
    "path": "/governed-escalation-case-study.html"
  },
  {
    "id": 37,
    "title": "Building Trust in AI Agents with Promise Theory Benefits",
    "searchTitle": "Building Trust in AI Agents with Promise Theory Benefits",
    "alt": "Building Trust in AI Agents with Promise Theory Benefits",
    "topic": "Promise Theory",
    "path": "/building-trust-ai-agents-promise-theory-benefits.html"
  },
  {
    "id": 38,
    "title": "Standardizing Agent Accountability with Promise Theory",
    "searchTitle": "Standardizing Agent Accountability with Promise Theory",
    "alt": "AI agent accountability with Promise Theory governance and traceable commitments.",
    "topic": "Promise Theory",
    "path": "/standardizing-agent-accountability-promise-theory.html"
  },
  {
    "id": 39,
    "title": "Governed AI for Payment Exceptions",
    "searchTitle": "Governed AI for Payment Exceptions",
    "alt": "Governed AI agents for financial services payment exception workflow",
    "topic": "Agent Studio",
    "path": "/governed-ai-agents-financial-services.html"
  },
  {
    "id": 40,
    "title": "Trusted AI Knowledge Agents for Healthcare",
    "searchTitle": "Trusted AI Knowledge Agents for Healthcare",
    "alt": "Scout Agentics case studies highlighting AI monitoring, observability, AI agent governance, and enterprise reliability",
    "topic": "Agent Studio",
    "path": "/trusted-ai-knowledge-agents-healthcare.html"
  },
  {
    "id": 41,
    "title": "Multi-Agent AI for Insurance Claims Review",
    "searchTitle": "Multi-Agent AI for Insurance Claims Review",
    "alt": "Multi-agent AI organizing evidence for insurance claims review with human oversight",
    "topic": "Agent Studio",
    "path": "/multi-agent-ai-insurance-claims-review.html"
  },
  {
    "id": 42,
    "title": "AI for Legal Document Review: Keeping Lawyers in Control",
    "searchTitle": "AI for Legal Document Review: Keeping Lawyers in Control",
    "alt": "AI for Legal Document Review: Keeping Lawyers in Control",
    "topic": "Agent Studio",
    "path": "/auditable-ai-agents-legal-document-review.html"
  }
];

export const caseImage = (id: number) => `/images/case-studies/${id}.webp`;
