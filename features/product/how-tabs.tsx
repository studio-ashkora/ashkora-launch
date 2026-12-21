"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { Check, Plug, ListChecks, Play, ClipboardCheck } from "lucide-react";
import clsx from "clsx";

const STEPS = [
  { id: "connect", n: "Connect", icon: Plug, title: "Connect the systems the work lives in", body: "Add a connection with a scoped credential. Quillon lists what it can see and starts read only. Nothing is copied out of the system to make that list." },
  { id: "plan", n: "Plan", icon: ListChecks, title: "Describe the job, review the plan", body: "Write the task the way you would to a colleague. Quillon proposes steps and the tool each step may call. You edit it, and mark the steps that must stop for approval." },
  { id: "act", n: "Act", icon: Play, title: "It does the work in your own tools", body: "Each step runs as tool calls against the connected systems, inside the policy. A call outside the policy is refused and logged, not retried with more access." },
  { id: "review", n: "Review", icon: ClipboardCheck, title: "A person signs off, the log keeps the record", body: "At an approval step the run waits with the exact change on screen. Approve or decline, and the decision is written to the audit log with your name." },
] as const;

const CONNECTIONS = [
  { name: "Shared inbox", scope: "read: messages, attachments", on: true },
  { name: "Ledger", scope: "read: payables · write: post, adjust", on: true },
  { name: "Ticket queue", scope: "read: tickets · write: reply, assign", on: true },
  { name: "Contract store", scope: "read: agreements", on: false },
];

export function HowTabs() {
  const [tab, setTab] = useState<string>("connect");
  const [conn, setConn] = useState(CONNECTIONS.map((c) => c.on));
  const [decision, setDecision] = useState<"none" | "approved" | "declined">("none");

  return (
    <Tabs.Root value={tab} onValueChange={(v) => setTab(v as string)} className="panel overflow-hidden">
      <Tabs.List aria-label="How Quillon works" className="relative grid grid-cols-2 border-b border-[var(--line)] sm:grid-cols-4">
        {STEPS.map((s, i) => (
          <Tabs.Tab key={s.id} value={s.id} className="how-tab flex min-h-14 items-center gap-2.5 border-[var(--line)] px-4 text-left text-[0.9375rem] text-[var(--mute)] outline-none data-[selected]:text-[var(--fg)] [&:nth-child(odd)]:border-r sm:border-r sm:last-of-type:border-r-0">
            <span className="font-mono text-[12px] tnum">{i + 1}</span>
            <span className="font-semibold">{s.n}</span>
          </Tabs.Tab>
        ))}
        <Tabs.Indicator className="how-ind absolute bottom-0 left-0 h-[2px] bg-[var(--signal-fill)]" />
      </Tabs.List>
      {STEPS.map((s) => (
        <Tabs.Panel key={s.id} value={s.id} className="grid grid-cols-[minmax(0,1fr)] outline-none lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="p-5 sm:p-7 lg:border-r lg:border-[var(--line)]">
            <s.icon size={20} aria-hidden="true" className="text-[var(--signal)]" />
            <h3 className="h-md mt-4">{s.title}</h3>
            <p className="mt-3 max-w-[48ch] text-[var(--mute)]">{s.body}</p>
          </div>
          <div className="min-w-0 bg-[#0d0f13] p-5 text-[#f2f1ec] sm:p-7">
            {s.id === "connect" ? (
              <ul className="m-0 grid list-none gap-2 p-0">
                {CONNECTIONS.map((c, i) => (
                  <li key={c.name} className="flex min-h-14 min-w-0 flex-wrap items-center gap-x-3 gap-y-1 rounded-[10px] border border-[#262a33] px-3.5 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.9375rem] font-semibold">{c.name}</p>
                      <p className="truncate font-mono text-[12px] text-[#a3a6ae]">{c.scope}</p>
                    </div>
                    <button type="button" aria-pressed={conn[i]} onClick={() => setConn((v) => v.map((x, j) => (j === i ? !x : x)))} className={clsx("btn !min-h-11 !px-3 text-[0.8125rem]", conn[i] ? "btn-ghost" : "btn-primary")}>
                      {conn[i] ? <><Check size={14} aria-hidden="true" className="text-[#c8f34b]" /> Connected</> : "Connect"}
                    </button>
                  </li>
                ))}
                <li className="mt-1 font-mono text-[12px] text-[#a3a6ae] tnum">{conn.filter(Boolean).length} of {CONNECTIONS.length} connected · all read only until granted</li>
              </ul>
            ) : s.id === "plan" ? (
              <ol className="m-0 grid list-none gap-1.5 p-0 font-mono text-[12.5px]">
                {["inbox.list · files.read_pdf", "ledger.query · match.pairs", "ledger.draft_adjustments", "ledger.post  [approval]", "notify.send"].map((l, i) => (
                  <li key={l} className={clsx("flex gap-3 rounded-[8px] border px-3 py-2.5", l.includes("approval") ? "border-[#7a5726] text-[#ffb454]" : "border-[#262a33]")}>
                    <span className="text-[#a3a6ae] tnum">{i + 1}</span>{l}
                  </li>
                ))}
              </ol>
            ) : s.id === "act" ? (
              <div className="grid gap-1.5 font-mono text-[12.5px]">
                {[["ledger.query", "204 ms", "52 open entries", "ok"], ["match.pairs", "341 ms", "35 exact, 3 differ", "ok"], ["payments.refund", "0 ms", "refused: not in policy", "refused"]].map(([t, ms, r, st]) => (
                  <div key={t} className="rounded-[8px] border border-[#262a33] px-3 py-2.5">
                    <div className="flex gap-2"><span className={st === "refused" ? "text-[#ffb454]" : "text-[#9fe8ff]"}>{t}</span><span className="ml-auto text-[#a3a6ae] tnum">{ms}</span></div>
                    <div className={st === "refused" ? "text-[#ffb454]" : ""}>→ {r}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-[10px] border border-[#7a5726] bg-[#1d170e] p-4">
                <p className="font-semibold text-[#ffb454]">Needs approval to write to the ledger</p>
                <p className="mt-1 text-[0.9375rem]">38 entries to payables for November, batch B-1126.</p>
                {decision === "none" ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="btn btn-warm" onClick={() => setDecision("approved")}>Approve and post</button>
                    <button type="button" className="btn btn-ghost" onClick={() => setDecision("declined")}>Decline</button>
                  </div>
                ) : (
                  <div className="mt-3" role="status">
                    <p className="font-mono text-[12.5px]">{decision === "approved" ? "09:41:16 · n.rahman · approved: ledger.payables · 38 entries" : "09:41:16 · n.rahman · declined: ledger.payables · 38 entries"}</p>
                    <button type="button" className="btn btn-ghost mt-3 !min-h-11 text-[0.8125rem]" onClick={() => setDecision("none")}>Undo</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </Tabs.Panel>
      ))}
      <style>{`
        .how-ind { width: var(--active-tab-width); height: 2px; transform: translate(var(--active-tab-left), calc(var(--active-tab-top) + var(--active-tab-height) - 2px)); top: 0; bottom: auto; transition: transform 220ms var(--ease-out), width 220ms var(--ease-out); }
        .how-tab:focus-visible { outline: 2px solid var(--signal); outline-offset: -4px; }
        @media (max-width: 639px) { .how-tab:nth-child(-n+2) { border-bottom: 1px solid var(--line); } }
        @media (hover: hover) and (pointer: fine) { .how-tab:hover { color: var(--fg); } }
        @media (prefers-reduced-motion: reduce) { .how-ind { transition: none; } }
      `}</style>
    </Tabs.Root>
  );
}
