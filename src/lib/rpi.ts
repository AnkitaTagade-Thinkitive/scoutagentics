// The RI² calculator rules, copied from the live page's script.

export const RPI_FACTORS = [
  "Transit Loss",
  "OS Errors",
  "Transit Latency",
  "Method Instability",
  "Application Lag",
  "Syslog",
  "Browser Penalty",
  "Applog",
  "Server Penalty",
  "UX Degraded",
  "Infrastructure Penalty",
  "Business Danger Ratio (BDR)",
  "OS Reach",
];

/** Highest penalty a single factor can have. */
export const RPI_MAX = 8;

/** 100 minus the total penalty as a share of the largest possible total. */
export function rpiScore(penalties: number[]) {
  const total = penalties.reduce((sum, p) => sum + p, 0);
  return Math.max(0, Math.min(100, 100 - (total / (RPI_FACTORS.length * RPI_MAX)) * 100));
}

export type RpiZone = "green" | "orange" | "red";

export function rpiZone(score: number): RpiZone {
  if (score >= 96.99) return "green";
  return score > 93 ? "orange" : "red";
}
