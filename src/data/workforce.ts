/** The Director and the twelve managers shown in the Mission Control org chart. */
export type Agent = { id: string; name: string; role: string };

export const director: Agent = { id: "director", name: "The Director", role: "Chief of Staff" };

export const managers: Agent[] = [
  { id: "hadley", name: "Hadley", role: "Sales Manager" },
  { id: "dana", name: "Dana", role: "Marketing Manager" },
  { id: "sitterson", name: "Sitterson", role: "Finance Manager" },
  { id: "curt", name: "Curt", role: "Product Manager" },
  { id: "holden", name: "Holden", role: "IT Operations Manager" },
  { id: "phoebe", name: "Phoebe", role: "EHR Manager" },
  { id: "wendy", name: "Wendy", role: "Business Intelligence" },
  { id: "ronald", name: "Ronald", role: "PMO Manager" },
  { id: "truman", name: "Truman", role: "Special Projects Manager" },
  { id: "jules", name: "Jules", role: "HR Manager" },
  { id: "harbinger", name: "The Harbinger", role: "Compliance Manager" },
  { id: "marty", name: "Marty", role: "IT Development Manager" },
];

export const workforce: Agent[] = [director, ...managers];

export const agentImage = (id: string) => `/images/agents/${id}.webp`;

/** Lets one section ask the chat doors to open a particular agent. */
export const OPEN_AGENT_EVENT = "mc:open-agent";
