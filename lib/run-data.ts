export type TaskId = "invoices" | "support" | "contract";

export type Call = {
  tool: string;
  args: string;
  ms: number;
  result: string;
  /** read calls change nothing; write calls change a connected system. */
  mode: "read" | "write";
};

export type Step = {
  title: string;
  calls: Call[];
  /** When present, the step stops here and waits for a person before its calls run. */
  gate?: { title: string; detail: string; writes: string; approve: string };
};

export type Task = {
  id: TaskId;
  tab: string;
  short: string;
  prompt: string;
  steps: Step[];
  closing: string;
  declined: string;
  /** Seconds after the run began at which the person approves (they read the card first). */
  readSeconds: number;
};

export const APPROVER = { handle: "n.rahman", name: "Nadia Rahman", role: "Finance operations", initials: "NR" } as const;
export const RUN_DATE = "Mon 14 Dec 2026";
export const RUN_START = 9 * 3600 + 41 * 60 + 7;

export const TASKS: Record<TaskId, Task> = {
  invoices: {
    id: "invoices",
    tab: "Supplier invoices",
    short: "Invoices",
    prompt: "Reconcile this month's supplier invoices against the ledger",
    readSeconds: 6,
    closing: "Run complete. 38 entries posted to the ledger, summary sent to finance.",
    declined: "Stopped before the write. Nothing in the ledger was changed.",
    steps: [
      {
        title: "Collect the invoices received in November",
        calls: [
          { tool: "inbox.list", args: '{ label: "supplier-invoices", since: "2026-11-01" }', ms: 118, mode: "read", result: "41 messages, 38 with an attached PDF" },
          { tool: "files.read_pdf", args: "{ count: 38, extract: [\"supplier\", \"amount\", \"po_ref\"] }", ms: 612, mode: "read", result: "38 parsed, 0 unreadable" },
        ],
      },
      {
        title: "Match each invoice to a ledger entry",
        calls: [
          { tool: "ledger.query", args: '{ account: "payables", period: "2026-11" }', ms: 204, mode: "read", result: "52 open entries" },
          { tool: "match.pairs", args: '{ keys: ["supplier", "amount", "po_ref"] }', ms: 341, mode: "read", result: "35 exact, 3 differ, 0 unmatched" },
        ],
      },
      {
        title: "Draft adjustments for the three differences",
        calls: [
          { tool: "ledger.draft_adjustments", args: '{ invoices: ["INV-20418", "INV-20433", "INV-20447"] }', ms: 188, mode: "read", result: "3 drafts: amount transposed, VAT rate, duplicate entry" },
        ],
      },
      {
        title: "Post the matches and adjustments to the ledger",
        gate: {
          title: "Needs approval to write to the ledger",
          detail: "35 matched entries will be marked reconciled and 3 adjustments posted to payables for November.",
          writes: "ledger.payables · 38 entries · reversible for 30 days",
          approve: "Approve and post",
        },
        calls: [
          { tool: "ledger.post", args: '{ entries: 38, period: "2026-11", batch: "B-1126" }', ms: 903, mode: "write", result: "38 posted to batch B-1126" },
        ],
      },
      {
        title: "Send the summary to finance",
        calls: [{ tool: "notify.send", args: '{ channel: "finance-ops", attach: "B-1126" }', ms: 142, mode: "write", result: "Summary delivered to finance-ops" }],
      },
    ],
  },
  support: {
    id: "support",
    tab: "Support triage",
    short: "Support",
    prompt: "Triage this morning's support queue and draft replies",
    readSeconds: 7,
    closing: "Run complete. 18 replies sent, 7 held for the team, 2 escalated to billing leads.",
    declined: "Stopped before sending. The drafts stay in the queue for a person to edit.",
    steps: [
      {
        title: "Read everything that arrived since 07:00",
        calls: [
          { tool: "queue.list", args: '{ status: "new", since: "07:00" }', ms: 96, mode: "read", result: "27 new tickets" },
          { tool: "queue.read", args: "{ ids: 27, include: [\"thread\", \"plan\"] }", ms: 388, mode: "read", result: "27 threads read, 3 with attachments" },
        ],
      },
      {
        title: "Classify and rank by urgency",
        calls: [
          { tool: "classify.tickets", args: '{ labels: ["billing", "access", "bug", "how-to"] }', ms: 420, mode: "read", result: "billing 9, access 7, bug 6, how-to 5" },
          { tool: "queue.rank", args: '{ by: ["blocked", "waiting_hours"] }', ms: 61, mode: "read", result: "2 blocked for over 24 hours" },
        ],
      },
      {
        title: "Draft replies from the help articles",
        calls: [
          { tool: "kb.search", args: '{ q: "refund window, reset link", limit: 4 }', ms: 133, mode: "read", result: "4 articles matched" },
          { tool: "replies.draft", args: '{ tickets: 25, tone: "plain", cite: true }', ms: 1240, mode: "read", result: "18 drafts ready, 7 held for a person" },
        ],
      },
      {
        title: "Send the replies and escalate the blocked tickets",
        gate: {
          title: "Needs approval to send replies",
          detail: "18 replies go to the people who wrote in. 7 tickets stay open for the team. 2 blocked tickets are assigned to the billing leads.",
          writes: "queue.reply · 18 messages · queue.assign · 2 tickets",
          approve: "Approve and send",
        },
        calls: [
          { tool: "queue.reply", args: "{ drafts: 18, send: true }", ms: 774, mode: "write", result: "18 sent, 0 bounced" },
          { tool: "queue.assign", args: '{ ids: ["T-8841", "T-8852"], team: "billing-leads" }', ms: 120, mode: "write", result: "2 escalated with a note" },
        ],
      },
    ],
  },
  contract: {
    id: "contract",
    tab: "Contract review",
    short: "Contracts",
    prompt: "Review the supplier agreement against our procurement policy",
    readSeconds: 8,
    closing: "Run complete. Redlined copy shared with the supplier, follow-up set for Mon 21 Dec.",
    declined: "Stopped before sharing. The redlines stay in the contract store as a draft.",
    steps: [
      {
        title: "Load the agreement and the policy it is checked against",
        calls: [
          { tool: "contracts.get", args: '{ id: "SA-0412" }', ms: 164, mode: "read", result: "Supplier agreement, 24 pages, 31 clauses" },
          { tool: "policy.load", args: '{ set: "procurement" }', ms: 87, mode: "read", result: "14 rules, version 6" },
        ],
      },
      {
        title: "Check every clause against every rule",
        calls: [{ tool: "clauses.check", args: "{ clauses: 31, rules: 14 }", ms: 1020, mode: "read", result: "11 rules clear, 2 differ (7.2, 12.4), 1 missing" }],
      },
      {
        title: "Draft the redlines",
        calls: [
          { tool: "redline.draft", args: '{ clauses: ["7.2", "12.4"], basis: "policy" }', ms: 612, mode: "read", result: "2 redlines: payment terms 60 to 30 days, liability cap" },
          { tool: "clauses.propose", args: '{ rule: "data-return-on-exit" }', ms: 256, mode: "read", result: "1 clause proposed for section 14" },
        ],
      },
      {
        title: "Share the redlined copy with the supplier",
        gate: {
          title: "Needs approval to share outside the company",
          detail: "Version 2 with three tracked changes goes to the supplier's legal contact. Comments stay open until Mon 21 Dec.",
          writes: "contracts.share · SA-0412 v2 · 1 external recipient",
          approve: "Approve and share",
        },
        calls: [
          { tool: "contracts.share", args: '{ id: "SA-0412", version: "v2-redline", to: "supplier-legal" }', ms: 241, mode: "write", result: "Shared, comments open until 21 Dec" },
          { tool: "tasks.create", args: '{ owner: "legal-ops", due: "2026-12-21" }', ms: 118, mode: "write", result: "Follow-up created for Mon 21 Dec" },
        ],
      },
    ],
  },
};

export const TASK_ORDER: TaskId[] = ["invoices", "support", "contract"];
