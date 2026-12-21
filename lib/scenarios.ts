import type { TaskId } from "./run-data";

export type Scenario = {
  id: TaskId;
  name: string;
  line: string;
  who: string;
  does: string[];
  asks: string;
  systems: string[];
};

export const SCENARIOS: Scenario[] = [
  {
    id: "invoices",
    name: "Reconcile supplier invoices",
    line: "Month-end matching, done before the first person is in.",
    who: "Finance operations",
    does: ["Reads the month's invoices from the shared inbox and parses each attachment", "Matches every invoice to a ledger entry by supplier, amount and purchase order", "Drafts adjustments for the ones that differ and explains why"],
    asks: "Before it posts to the ledger. You see the entries and the adjustments, and the batch is reversible for 30 days.",
    systems: ["Shared inbox", "Ledger", "Team chat"],
  },
  {
    id: "support",
    name: "Triage the support queue",
    line: "Every ticket read, ranked and answered from your own help articles.",
    who: "Customer operations",
    does: ["Reads new tickets and sorts them by topic and how long they have been blocked", "Drafts replies that quote the help article they came from", "Holds anything it is unsure about for a person"],
    asks: "Before replies are sent, and before a ticket is reassigned. Held tickets never leave the queue.",
    systems: ["Ticket queue", "Help articles", "Payments queue"],
  },
  {
    id: "contract",
    name: "Review contracts against policy",
    line: "Every clause checked against every rule, with the redlines drafted.",
    who: "Legal operations",
    does: ["Loads the agreement and the procurement policy it is checked against", "Compares each clause with each rule and lists where they differ", "Drafts redlines in tracked changes, with the rule that each one cites"],
    asks: "Before anything is shared outside the company. The agreement stays a draft in the contract store until then.",
    systems: ["Contract store", "Policy set", "Task list"],
  },
];
