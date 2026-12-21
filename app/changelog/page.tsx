import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Launch notes for Quillon, from the first early-access workspaces in October 2026 to general availability on 2 February 2027.",
};

const ENTRIES = [
  {
    date: "2027-02-02", label: "Tue 2 Feb 2027", version: "1.0", title: "Quillon 1.0 is generally available",
    notes: ["Team and Enterprise plans open to everyone. Early-access workspaces move over with their connections, policies and audit log.", "Single sign-on with your identity provider on Enterprise.", "Audit log streaming to a store you own, on Enterprise."],
    upcoming: true,
  },
  {
    date: "2027-01-18", label: "Mon 18 Jan 2027", version: "0.9", title: "Two-person approval",
    notes: ["A policy can require two approvers on a step, from different roles.", "The person who started a run can be barred from approving it.", "Approval cards now say whether the change can be reversed and for how long."],
    upcoming: true,
  },
  {
    date: "2026-12-14", label: "Mon 14 Dec 2026", version: "0.8", title: "The approval inbox, with keyboard triage",
    notes: ["All waiting approvals in one place. J and K move, A approves, R rejects, U undoes the last decision.", "Approvals expire after 24 hours by default. An expired step is skipped, never run.", "Audit log export as CSV or JSON, for the rows you have filtered or for the whole day."],
  },
  {
    date: "2026-11-30", label: "Mon 30 Nov 2026", version: "0.7", title: "Contract review",
    notes: ["Check an agreement clause by clause against a policy set, with the differences listed by rule.", "Redlines are drafted as tracked changes and cite the rule they come from.", "Sharing outside the company is always an approval step."],
  },
  {
    date: "2026-11-09", label: "Mon 9 Nov 2026", version: "0.6", title: "Plans you can edit",
    notes: ["Reorder steps, require approval on any step and see the plan as code beside the editor.", "Plan checks flag a write that runs before the read it depends on.", "The TypeScript SDK returns the plan before any tool is called."],
  },
  {
    date: "2026-10-19", label: "Mon 19 Oct 2026", version: "0.5", title: "First early-access workspaces",
    notes: ["Connections to shared inboxes, ledgers and ticket queues, read only by default.", "Per-connection write grants with ask-first on.", "An append-only audit log with an actor on every entry."],
  },
];

export default function ChangelogPage() {
  return (
    <div className="wrap section !pt-10 lg:!pt-16">
      <h1 className="display h-lg">Changelog</h1>
      <p className="lede mt-4">What has shipped, and what ships at 1.0. Dates are UK.</p>
      <ol className="m-0 mt-12 list-none p-0">
        {ENTRIES.map((e) => (
          <li key={e.date} className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-3 border-t border-[var(--line)] py-10 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
            <div>
              <time dateTime={e.date} className="label tnum block">{e.label}</time>
              <p className="mt-2 font-mono text-[12.5px] tnum">
                <span className="text-[var(--fg)]">v{e.version}</span>
                {e.upcoming ? <span className="ml-2 text-[var(--ice)]">Scheduled</span> : <span className="ml-2 text-[var(--signal)]">Shipped</span>}
              </p>
            </div>
            <div className="max-w-[64ch]">
              <h2 className="h-md">{e.title}</h2>
              <ul className="m-0 mt-4 grid list-none gap-2.5 p-0">
                {e.notes.map((n) => <li key={n} className="flex gap-3"><span aria-hidden="true" className="mt-[10px] size-1.5 shrink-0 rounded-full bg-[var(--mute)]" />{n}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
