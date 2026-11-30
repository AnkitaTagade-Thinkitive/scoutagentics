/**
 * The four cards on the live Help Guides page. `intro` and `topics` are not on that page: they
 * are the opening sentence and section headings of each guide itself, so keep them in step.
 */
import { AppWindow, BellRing, LayoutDashboard, MapPin, type LucideIcon } from "lucide-react";

export type HelpGuide = {
  id: string;
  title: string;
  intro: string;
  topics: string[];
  path: string;
  image: { file: string; width: number; height: number; alt: string };
  icon: LucideIcon;
  color: string;
};

export const helpGuides: HelpGuide[] = [
  {
    id: "dashboard-overview",
    title: "Dashboard Overview",
    intro: "You can easily view the stats of the applications being monitored using the Dashboards screens.",
    topics: ["Home", "Monitoring Stats", "Observability Dashboard"],
    path: "/dashboard-overview.html",
    image: { file: "dashboard", width: 613, height: 421, alt: "Stats summary" },
    icon: LayoutDashboard,
    color: "#38bdf8",
  },
  {
    id: "app-overview",
    title: "App Overview",
    intro: "You can easily add applications to your account using Scout’s catalog of preloaded applications or by adding additional applications of your choice.",
    topics: ["App Catalog", "Add a New App"],
    path: "/app-overview.html",
    image: { file: "apps", width: 586, height: 404, alt: "App oversight" },
    icon: AppWindow,
    color: "#2dd4bf",
  },
  {
    id: "alert-policy",
    title: "Alert Policy Overview",
    intro: "You can configure alerts from this screen.",
    topics: ["Manage Alert Global Policies", "Create Alert Global Policy"],
    path: "/alert-policy.html",
    image: { file: "alerts", width: 582, height: 413, alt: "Alert notification policy" },
    icon: BellRing,
    color: "#fbbf24",
  },
  {
    id: "monitoring-points",
    title: "Monitoring Points",
    intro: "Administrator and Power User can Manage Monitoring Point.",
    topics: ["Manage Monitoring Point", "Create a MP"],
    path: "/monitoring-points.html",
    image: { file: "monitoring-points", width: 599, height: 453, alt: "Monitoring points" },
    icon: MapPin,
    color: "#a78bfa",
  },
];
