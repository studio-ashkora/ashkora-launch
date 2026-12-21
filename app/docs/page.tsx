import type { Metadata } from "next";
import { CodeBlock } from "@/features/docs/code-block";
import { Outline } from "@/features/docs/outline";

export const metadata: Metadata = {
  title: "Docs",
  description: "Quickstart, the TypeScript SDK, the permissions model, approvals and the audit log: everything you need to put Quillon to work.",
};

const ITEMS = [
  { id: "quickstart", label: "Quickstart" },
  { id: "sdk", label: "Start a run from code" },
  { id: "permissions", label: "Permissions model" },
  { id: "approvals", label: "Approvals" },
  { id: "audit-log", label: "Audit log" },
];

const INSTALL = `npm install @quillon/sdk`;

const SDK = `
import { Quillon } from "@quillon/sdk";

const quillon = new Quillon({ apiKey: process.env.QUILLON_API_KEY! });

// Start a run. Quillon plans first and returns before anything is written.
const run = await quillon.runs.create({
  task: "Reconcile this month's supplier invoices against the ledger",
  connections: ["shared-inbox", "ledger", "team-chat"],
  policy: "finance-default",
});

console.log(run.plan.steps.map((s) => s.title));

// Steps that write wait for a person. Listen for them.
for await (const event of quillon.runs.events(run.id)) {
  if (event.type === "approval.requested") {
    console.log(\`\${event.step.title} needs \${event.approverRole}\`);
  }
  if (event.type === "run.completed") {
    console.log(\`\${event.actions} actions, all in the audit log\`);
    break;
  }
}
`;

const POLICY = `
agent: quillon
grants:
  shared-inbox: [read]
  ledger: [read, write]
  team-chat: [read, write]
approval:
  ledger.write: { approver: finance-ops, expires: 24h }
  default: ask-first
`;

const APPROVE = `
// Approve from your own tooling. The approver is the person the key belongs to.
await quillon.approvals.decide(approvalId, {
  decision: "approve",
  note: "Checked the three adjustments against the PDFs",
});
`;

const AUDIT = `
{
  "id": "E-4126",
  "at": "2026-12-14T09:41:17Z",
  "actor": "quillon",
  "on_behalf_of": "n.rahman",
  "kind": "write",
  "tool": "ledger.post",
  "detail": "38 posted to batch B-1126",
  "run": "R-2201",
  "approval": "AP-3107"
}
`;

export default function DocsPage() {
  return (
    <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 py-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Outline items={ITEMS} />
      </aside>
      <article className="min-w-0 max-w-[76ch]">
        <h1 className="display h-lg">Docs</h1>
        <p className="lede mt-4">Quillon runs as a hosted service with a TypeScript SDK. You connect systems, set a policy, and start runs from the console or from code.</p>

        <section id="quickstart" aria-labelledby="quickstart-h" className="docs-sec">
          <h2 id="quickstart-h" className="h-md">Quickstart</h2>
          <ol className="docs-ol">
            <li>Create an API key in the console under <b>Settings, API keys</b>. Keys belong to a person, and runs started with a key are logged against them.</li>
            <li>Connect at least one system. A new connection is read only.</li>
            <li>Install the SDK and start a run.</li>
          </ol>
          <div className="mt-5"><CodeBlock code={INSTALL} lang="bash" title="Terminal" /></div>
        </section>

        <section id="sdk" aria-labelledby="sdk-h" className="docs-sec">
          <h2 id="sdk-h" className="h-md">Start a run from code</h2>
          <p>A run begins with a plan. <code>runs.create</code> returns once the plan exists, before any tool is called, so you can read it, store it or show it to someone. The run then continues on its own and stops at every step the policy marks for approval.</p>
          <div className="mt-5"><CodeBlock code={SDK} lang="ts" title="start-run.ts" /></div>
        </section>

        <section id="permissions" aria-labelledby="permissions-h" className="docs-sec">
          <h2 id="permissions-h" className="h-md">Permissions model</h2>
          <p>A policy grants Quillon <code>read</code> or <code>write</code> on each connection. There is no wildcard. Anything not granted is refused at the tool call, and the refusal is logged. Write grants ask first by default; turning that off for a connection is a policy change that is itself logged.</p>
          <div className="mt-5"><CodeBlock code={POLICY} lang="yaml" title="policy.yaml" /></div>
        </section>

        <section id="approvals" aria-labelledby="approvals-h" className="docs-sec">
          <h2 id="approvals-h" className="h-md">Approvals</h2>
          <p>An approval shows the exact change: the system, the tool, the number of records and whether it can be reversed. Approvers are set by role. An approval that nobody answers expires and the step is skipped, never run.</p>
          <div className="mt-5"><CodeBlock code={APPROVE} lang="ts" title="approve.ts" /></div>
        </section>

        <section id="audit-log" aria-labelledby="audit-log-h" className="docs-sec">
          <h2 id="audit-log-h" className="h-md">Audit log</h2>
          <p>Every read, write, approval and refusal becomes one entry with the actor, the person the action was taken for, the tool and the run. Entries are append only. Export them from the console as CSV or JSON, or stream them to your own store.</p>
          <div className="mt-5"><CodeBlock code={AUDIT} lang="json" title="entry.json" /></div>
        </section>
      </article>
      <style>{`
        .docs-sec { padding-top: 56px; }
        .docs-sec h2 { margin-bottom: 14px; }
        .docs-sec > p { color: var(--fg); max-width: 68ch; }
        .docs-sec code:not(pre code) { font-size: 0.875em; padding: 1px 6px; border-radius: 5px; background: var(--s2); border: 1px solid var(--line); }
        .docs-ol { margin: 0; padding-left: 1.25rem; display: grid; gap: 10px; }
        .docs-ol li::marker { font-family: var(--font-mono); color: var(--mute); }
      `}</style>
    </div>
  );
}
