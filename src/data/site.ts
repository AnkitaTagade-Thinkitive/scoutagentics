/** Links to pages that are not rebuilt yet point at the live site. */
const BASE = "https://www.scoutagentics.com";
export const live = (path: string) => `${BASE}${path}`;

export const LOGIN_URL = "https://portal.scoutitmonitor.com/";
export const DEMO_URL = "/contact-us#contact-form";

export type NavItem = { title: string; sub?: string; description?: string; href: string };

export type NavMenu = {
  label: string;
  panel: {
    title: string;
    text: string;
    note?: string;
    stats?: { value: string; label: string }[];
    links: { label: string; href: string }[];
  };
  heading: string;
  items: NavItem[];
};

const featureLinks: NavItem[] = [
  { title: "Agent Studio", href: "/feature/agentstudio", description: "Design, build, and orchestrate AI agents with low-code tools and enterprise guardrails." },
  { title: "Centralized Agent Ops", href: "/solutions/missioncontrol", description: "Operate, monitor, and optimize every agent from a single command center." },
  { title: "Agentic Assessment & Discovery", href: "/assessment", description: "Discover shadow agents, assess your agentic opportunities, and build an agentic roadmap." },
  { title: "Enterprise Event Intelligence", href: "/feature/eis", description: "Ingest any data and correlate across all domains for faster and smarter decisions." },
  { title: "Reliability Intelligence Index (RI²)", href: "/feature/rpi", description: "RI² scoring shows how well agents work with humans and their business impact." },
  { title: "Promise Theory Governance", href: "/promise-theory", description: "Agent swarms governed by Promise Theory with constant reinforcement by “The Critic”." },
];

const solutionLinks: NavItem[] = [
  { title: "Total Signal", sub: "Enterprise Event Intelligence System", href: "/feature/eis", description: "Full-stack monitoring and observability across networks, infrastructure, apps, and AI." },
  { title: "Agentic Ignition", sub: "Agentic Transformation Platform", href: "/solutions/atp", description: "Find high-value AI opportunities and adopt secure, governed agents." },
  { title: "The Forge", sub: "Agentic Studio · Build", href: "/feature/agentstudio", description: "Design, build, test, and deploy production-ready AI agents with guardrails included." },
  { title: "Ground Control", sub: "Management & Governance", href: "/feature/agentstudio", description: "Centralized controls, policies, and lifecycle management for every agent you run." },
  { title: "Mission Control", sub: "Agentic Workforce Execution", href: "/solutions/missioncontrol", description: "Direct your agentic workforce by chat, turning intent into action." },
  { title: "Legacy Liftoff", sub: "RecodeIT", href: "/solutions/recodeit", description: "Bring legacy systems into the agentic era with AI-driven automation." },
  { title: "Healthcare AI Agents", sub: "Clinical & Revenue Workflows", href: "/solutions/healthcare-ai-agent", description: "Clinical documentation, data queries, wound assessment, and denial management with human oversight." },
];

const resourceLinks: NavItem[] = [
  { title: "Blogs", href: live("/blog/"), description: "Latest insights, trends, and best practices in reliability engineering." },
  { title: "Case Studies", href: "/case-studies", description: "Real customer success stories and measurable results." },
  { title: "Help Guides", href: "/help-guide", description: "Step-by-step tutorials and documentation to get you started." },
  { title: "Documentation", href: "/documentation", description: "Guides, API references, and platform setup instructions." },
];

export const navMenus: NavMenu[] = [
  {
    label: "Features",
    panel: {
      title: "Platform Features",
      text: "Our patented innovations power the agentic era.",
      note: "All core differentiators are patent pending.",
      links: [
        { label: "See Platform Demo", href: DEMO_URL },
        { label: "View Documentation", href: "/documentation" },
      ],
    },
    heading: "Core Features",
    items: featureLinks,
  },
  {
    label: "Solutions",
    panel: {
      title: "Solutions Overview",
      text: "Tailored monitoring for every team and industry.",
      stats: [
        { value: "500", label: "Companies Worldwide" },
        { value: "40%", label: "Avg. Downtime Reduction" },
        { value: "99.9%", label: "Uptime SLA Achieved" },
      ],
      links: [
        { label: "Read Case Studies", href: "/case-studies" },
        { label: "Talk to an Expert", href: DEMO_URL },
        { label: "Calculate Your ROI", href: "/feature/rpi" },
      ],
    },
    heading: "Solutions",
    items: solutionLinks,
  },
  {
    label: "Resources",
    panel: {
      title: "Learning Center",
      text: "Expert insights and knowledge to maximize reliability.",
      stats: [
        { value: "200+", label: "Articles & Guides" },
        { value: "50+", label: "Case Studies Published" },
        { value: "24/7", label: "Expert Support" },
      ],
      links: [{ label: "Subscribe to Newsletter", href: "#newsletter" }],
    },
    heading: "Explore Resources",
    items: resourceLinks,
  },
];

export const footerColumns = [
  { title: "Features", links: featureLinks },
  { title: "Solutions", links: solutionLinks },
  { title: "Resources", links: [resourceLinks[2], resourceLinks[1], { ...resourceLinks[0], title: "Blog" }, resourceLinks[3]] },
  {
    title: "Company",
    links: [
      { title: "Contact", href: "/contact-us" },
      { title: "Leadership", href: live("/executiveleadership.html") },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Privacy Policy", href: live("/Privacy-policy.html") },
      { title: "Terms of Service", href: live("/Term-condition.html") },
      { title: "Sitemap", href: live("/SiteMap.html") },
      { title: "Legal Notice", href: live("/legalnotice.html") },
    ],
  },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61563679722770" },
  { label: "X", href: "https://x.com/ScoutITAi_ANI" },
  { label: "Instagram", href: "https://www.instagram.com/scoutagentics/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/99357118/" },
  { label: "YouTube", href: "https://www.youtube.com/@ScoutAgentics" },
];
