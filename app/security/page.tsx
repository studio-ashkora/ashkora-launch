import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Security",
  description: "What Quillon does to keep you in control: scoped permissions, approvals before writes, an append-only audit log, and data stored where you choose.",
};

const PARTS = [
  {
    id: "permissions",
    title: "Scoped permissions",
    claim: "Runs read only until you grant write.",
    points: [
      "Every connection starts with read access only, and only to what the credential you supply can see.",
      "Write is granted per connection, not per workspace. There is no wildcard grant.",
      "A tool call outside the policy is refused at the call and logged. Quillon does not retry it with other credentials.",
      "Policy changes are entries in the audit log, with the person who made them.",
    ],
    code: ["ledger: [read]", "ledger.post → refused: write not granted", "E-4131 · policy · refusal logged"],
  },
  {
    id: "approvals",
    title: "Approvals",
    claim: "Every action that changes something is logged with the approver.",
    points: [
      "Writes ask first by default. Turning ask-first off is a policy change you can see in the log.",
      "An approval shows the system, the tool, the number of records and whether it can be reversed.",
      "Approvers are set by role. The person who started a run can be prevented from approving it.",
      "Unanswered approvals expire and the step is skipped, never run.",
    ],
    code: ["AP-3107 · ledger.post · 38 entries", "approver: finance-ops · expires: 24h", "approved by n.rahman · 09:41:16"],
  },
  {
    id: "audit",
    title: "The audit log",
    claim: "Append only, with an actor on every line.",
    points: [
      "Each read, write, approval, refusal and policy change is one entry with actor, time, tool and run.",
      "Entries cannot be edited or deleted from the console or the API.",
      "Export as CSV or JSON, or stream entries to a store you own.",
      "Retention is 90 days on Team and set by you on Enterprise.",
    ],
    code: ["E-4126 · 09:41:17 · quillon for n.rahman", "write · ledger.post · R-2201", "edit → refused: entries are append only"],
  },
  {
    id: "data",
    title: "Data handling",
    claim: "You choose where data is stored.",
    points: [
      "Choose the region for run data and the audit log when the workspace is created: United Kingdom or European Union.",
      "Quillon reads records at the moment a step needs them. It does not copy whole systems to plan.",
      "Run inputs and outputs are kept for 30 days and then deleted, unless you set a shorter period.",
      "Your data is not used to train models.",
    ],
    code: ["workspace.region: uk", "run_data.retention: 30d", "training_use: none"],
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="wrap section !pb-8 !pt-10 lg:!pt-16" aria-labelledby="sec-h">
        <h1 id="sec-h" className="display h-lg max-w-[20ch]">You stay in control of what it touches.</h1>
        <p className="lede mt-5">This page describes how Quillon is designed, in terms you can check against the product: what it can reach, when it stops, what it records and where your data lives.</p>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {PARTS.map((p) => <a key={p.id} href={`#${p.id}`} className="btn btn-ghost">{p.title}</a>)}
        </nav>
      </section>
      {PARTS.map((p, i) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className={`${i === 3 ? "paper " : ""}sect-bg py-16 sm:py-20`}>
          <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <h2 id={`${p.id}-h`} className="h-md">{p.title}</h2>
              <p className="mt-3 font-display text-[1.375rem] leading-snug tracking-[-0.015em] text-[var(--signal)]">{p.claim}</p>
              <div className="mt-6 rounded-[10px] bg-[#0d0f13] p-4 font-mono text-[12.5px] leading-[1.8] text-[#f2f1ec]">
                {p.code.map((c) => <p key={c} className={c.includes("refused") ? "text-[#ffb454]" : ""}>{c}</p>)}
              </div>
            </div>
            <ul className="m-0 grid list-none gap-0 p-0">
              {p.points.map((pt) => <li key={pt} className="border-b border-[var(--line)] py-4 first:pt-0">{pt}</li>)}
            </ul>
          </div>
        </section>
      ))}
      <section className="wrap pb-20 pt-4">
        <p className="lede">Questions about a specific control? Tell us what you need to check.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/request-access" className="btn btn-primary">Request access</Link>
          <Link href="/docs#permissions" className="btn btn-ghost">Read the permissions model</Link>
        </div>
      </section>
    </>
  );
}
