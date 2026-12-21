export type Approval = {
  id: string;
  title: string;
  system: string;
  action: string;
  requester: string;
  age: string;
  /** What changes if approved, in the words the approver reads. */
  effect: string[];
  risk: "low" | "medium" | "high";
};

export const APPROVALS: Approval[] = [
  { id: "AP-3107", title: "Post 38 reconciled entries", system: "Ledger", action: "ledger.post", requester: "Reconcile supplier invoices", age: "2 min", risk: "medium", effect: ["35 entries marked reconciled", "3 adjustments posted to payables", "Reversible for 30 days"] },
  { id: "AP-3106", title: "Send 18 replies to customers", system: "Ticket queue", action: "queue.reply", requester: "Triage the support queue", age: "6 min", risk: "medium", effect: ["18 replies sent in the customer's thread", "7 tickets stay open for the team", "Drafts quote the help articles they used"] },
  { id: "AP-3105", title: "Share redlined agreement SA-0412", system: "Contract store", action: "contracts.share", requester: "Review the supplier agreement", age: "11 min", risk: "high", effect: ["Version 2 goes to one external recipient", "3 tracked changes visible to them", "Comments open until Mon 21 Dec"] },
  { id: "AP-3104", title: "Refund 4 duplicate card charges", system: "Payments queue", action: "refunds.issue", requester: "Triage the support queue", age: "19 min", risk: "high", effect: ["4 refunds issued to the original card", "Total £212.40", "Customers are told by email"] },
  { id: "AP-3103", title: "Archive 61 closed purchase orders", system: "Ledger", action: "orders.archive", requester: "Month-end tidy", age: "34 min", risk: "low", effect: ["61 orders moved to the archive", "Still searchable and restorable"] },
  { id: "AP-3102", title: "Assign 2 blocked tickets to billing leads", system: "Ticket queue", action: "queue.assign", requester: "Triage the support queue", age: "52 min", risk: "low", effect: ["2 tickets reassigned with a note", "Both blocked for over 24 hours"] },
];
