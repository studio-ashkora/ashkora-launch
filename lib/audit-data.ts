export type AuditKind = "read" | "write" | "approve" | "decline";
export type AuditEntry = { id: string; time: string; who: string; kind: AuditKind; tool: string; what: string; run: string };

type T = [string, string, AuditKind, string, string, string];
// time, who, kind, tool, what, run
const RAW: T[] = [
  ["09:41:07", "quillon", "read", "inbox.list", "41 messages since 1 Nov", "R-2201"],
  ["09:41:08", "quillon", "read", "files.read_pdf", "38 invoices parsed", "R-2201"],
  ["09:41:09", "quillon", "read", "ledger.query", "52 open payables entries", "R-2201"],
  ["09:41:09", "quillon", "read", "match.pairs", "35 exact, 3 differ", "R-2201"],
  ["09:41:10", "quillon", "read", "ledger.draft_adjustments", "3 drafts: INV-20418, INV-20433, INV-20447", "R-2201"],
  ["09:41:16", "n.rahman", "approve", "ledger.post", "approved 38 entries to payables", "R-2201"],
  ["09:41:17", "quillon", "write", "ledger.post", "38 posted to batch B-1126", "R-2201"],
  ["09:41:18", "quillon", "write", "notify.send", "summary delivered to finance-ops", "R-2201"],
  ["09:43:02", "quillon", "read", "queue.list", "27 new tickets since 07:00", "R-2202"],
  ["09:43:03", "quillon", "read", "queue.read", "27 threads read", "R-2202"],
  ["09:43:04", "quillon", "read", "classify.tickets", "billing 9, access 7, bug 6, how-to 5", "R-2202"],
  ["09:43:05", "quillon", "read", "replies.draft", "18 drafts, 7 held for a person", "R-2202"],
  ["09:43:12", "a.osei", "approve", "queue.reply", "approved 18 replies", "R-2202"],
  ["09:43:13", "quillon", "write", "queue.reply", "18 sent, 0 bounced", "R-2202"],
  ["09:43:13", "quillon", "write", "queue.assign", "T-8841, T-8852 to billing-leads", "R-2202"],
  ["09:46:31", "quillon", "read", "contracts.get", "SA-0412, 24 pages, 31 clauses", "R-2203"],
  ["09:46:32", "quillon", "read", "clauses.check", "11 clear, 2 differ (7.2, 12.4), 1 missing", "R-2203"],
  ["09:46:33", "quillon", "read", "redline.draft", "2 redlines drafted", "R-2203"],
  ["09:46:41", "j.walker", "decline", "contracts.share", "declined sharing v2 until clause 12.4 is reworded", "R-2203"],
  ["09:48:10", "quillon", "read", "refunds.find", "4 duplicate card charges, £212.40", "R-2204"],
  ["09:48:24", "a.osei", "approve", "refunds.issue", "approved 4 refunds", "R-2204"],
  ["09:48:25", "quillon", "write", "refunds.issue", "4 issued to the original card", "R-2204"],
  ["09:49:02", "quillon", "read", "orders.list", "61 closed purchase orders", "R-2205"],
  ["09:49:09", "n.rahman", "approve", "orders.archive", "approved 61 orders", "R-2205"],
  ["09:49:10", "quillon", "write", "orders.archive", "61 moved to the archive", "R-2205"],
  ["09:51:44", "quillon", "read", "contracts.get", "SA-0412 v3, 24 pages", "R-2206"],
  ["09:51:46", "quillon", "read", "clauses.check", "12 clear, 1 differs (7.2)", "R-2206"],
  ["09:51:58", "j.walker", "approve", "contracts.share", "approved v3 to supplier-legal", "R-2206"],
  ["09:51:59", "quillon", "write", "contracts.share", "shared, comments open until 21 Dec", "R-2206"],
  ["09:52:00", "quillon", "write", "tasks.create", "follow-up for Mon 21 Dec", "R-2206"],
];

export const AUDIT: AuditEntry[] = RAW.map(([time, who, kind, tool, what, run], i) => ({ id: `E-${String(4120 + i)}`, time, who, kind, tool, what, run })).reverse();

export const KIND_LABEL: Record<AuditKind, string> = { read: "Read", write: "Write", approve: "Approved", decline: "Declined" };
