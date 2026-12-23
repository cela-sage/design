import type { Agent } from "../../index";

export interface Ticket {
  agent: Agent;
  about: string;
  column: "Backlog" | "Done" | "In progress";
  doing?: string;
  id: string;
  team: string;
  title: string;
}
export interface Project {
  about: string;
  id: string;
  leads: Agent[];
  name: string;
  tickets: Ticket[];
}

const kai: Agent = { name: "Kai", state: "working" };
const nova: Agent = { name: "Nova", state: "thinking" };
const wren: Agent = { name: "Wren" };
const iris: Agent = { name: "Iris" };

export const COLUMNS = ["Backlog", "In progress", "Done"] as const;

export const PROJECTS: Project[] = [
  {
    about: "4 tickets, 2 agents working",
    id: "cela",
    leads: [
      { name: "Maya", rank: "lead" },
      { name: "Theo", rank: "lead" },
      { name: "Ada", rank: "lead" },
    ],
    name: "Cela",
    tickets: [
      {
        about: "Five failed sign-ins lock an account for 15 minutes, and the person is told when to try again.",
        agent: kai,
        column: "In progress",
        doing: "Kai is running the sign-in checks",
        id: "limit",
        team: "Auth",
        title: "Rate limit sign-in",
      },
      {
        about: "The brief prints at 384px, in ink on canvas, with dashed rules between its sections.",
        agent: nova,
        column: "In progress",
        doing: "Nova is reading the print spec",
        id: "print",
        team: "Brief",
        title: "Print the morning brief",
      },
      {
        about: "Search answers from the last 90 days first, and says so.",
        agent: wren,
        column: "Backlog",
        id: "search",
        team: "Search",
        title: "Rank recent threads first",
      },
      {
        about: "Every invoice carries the workspace's own address.",
        agent: iris,
        column: "Done",
        id: "invoice",
        team: "Billing",
        title: "Put the address on invoices",
      },
    ],
  },
  {
    about: "1 ticket, nobody working",
    id: "sites",
    leads: [
      { name: "Noor", rank: "lead" },
      { name: "Hugo", rank: "lead" },
    ],
    name: "Sites",
    tickets: [
      {
        about: "The three oldest pages move to the new layout.",
        agent: { name: "Lena" },
        column: "Backlog",
        id: "layout",
        team: "Pages",
        title: "Move old pages to the new layout",
      },
    ],
  },
];
