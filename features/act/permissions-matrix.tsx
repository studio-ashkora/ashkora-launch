"use client";

import { useMemo, useState } from "react";
import { Switch } from "@base-ui/react/switch";
import NumberFlow from "@number-flow/react";

type Perm = { read: boolean; write: boolean; ask: boolean };
type Sys = { id: string; name: string; note: string };

const SYSTEMS: Sys[] = [
  { id: "inbox", name: "Shared inbox", note: "Messages and attachments" },
  { id: "ledger", name: "Ledger", note: "Payables and receivables" },
  { id: "tickets", name: "Ticket queue", note: "Support tickets and replies" },
  { id: "contracts", name: "Contract store", note: "Agreements and redlines" },
  { id: "payments", name: "Payments queue", note: "Refunds and payouts" },
  { id: "notify", name: "Team chat", note: "Channel messages" },
];

const START: Record<string, Perm> = {
  inbox: { read: true, write: false, ask: false },
  ledger: { read: true, write: true, ask: true },
  tickets: { read: true, write: true, ask: true },
  contracts: { read: true, write: false, ask: false },
  payments: { read: false, write: false, ask: false },
  notify: { read: true, write: true, ask: false },
};

export function PermissionsMatrix() {
  const [p, setP] = useState(START);
  const [live, setLive] = useState("");

  const set = (id: string, key: keyof Perm, v: boolean) => {
    const sys = SYSTEMS.find((s) => s.id === id)!;
    setP((cur) => {
      const n = { ...cur[id], [key]: v };
      if (key === "read" && !v) { n.write = false; n.ask = false; }
      if (key === "write" && v) { n.read = true; n.ask = true; }
      if (key === "write" && !v) n.ask = false;
      return { ...cur, [id]: n };
    });
    const label = key === "ask" ? "asks first" : key;
    setLive(`${sys.name}: ${label} ${v ? "on" : "off"}.${key === "write" && v ? " Reading and asking first were switched on with it." : ""}${key === "read" && !v ? " Writing was switched off with it." : ""}`);
  };

  const totals = useMemo(() => {
    const v = Object.values(p);
    return { read: v.filter((x) => x.read).length, write: v.filter((x) => x.write).length, ask: v.filter((x) => x.write && x.ask).length, free: v.filter((x) => x.write && !x.ask).length };
  }, [p]);

  return (
    <div className="panel overflow-hidden">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="min-w-0 lg:border-r lg:border-[var(--line)]">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">What Quillon may do in each connected system</caption>
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th scope="col" className="label px-4 py-3 font-normal sm:px-5">System</th>
                <th scope="col" className="label w-[3.5rem] px-0 py-3 text-center font-normal">Read</th>
                <th scope="col" className="label w-[3.5rem] px-0 py-3 text-center font-normal">Write</th>
                <th scope="col" className="label w-[3.5rem] px-0 py-3 pr-2 text-center font-normal sm:pr-3">Ask</th>
              </tr>
            </thead>
            <tbody>
              {SYSTEMS.map((s) => (
                <tr key={s.id} className="border-b border-[var(--line)] last:border-b-0">
                  <th scope="row" className="min-w-0 px-4 py-1 text-left font-normal sm:px-5">
                    <span className="block text-[0.9375rem] font-semibold">{s.name}</span>
                    <span className="hidden text-[0.8125rem] text-[var(--mute)] sm:block">{s.note}</span>
                  </th>
                  {(["read", "write", "ask"] as const).map((k) => (
                    <td key={k} className="p-0 text-center">
                      <Switch.Root
                        checked={p[s.id][k]}
                        disabled={k === "ask" && !p[s.id].write}
                        onCheckedChange={(v) => set(s.id, k, v)}
                        aria-label={`${s.name}: ${k === "ask" ? "ask first" : k}`}
                        className="sw relative inline-flex h-11 w-14 items-center justify-center rounded-md"
                      >
                        <span className="sw-track"><Switch.Thumb className="sw-thumb" /></span>
                      </Switch.Root>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="min-w-0 bg-[#0d0f13] p-4 text-[#f2f1ec] sm:p-5">
          <p className="label !text-[#a3a6ae]">policy.yaml · the policy as it stands</p>
          <pre className="mt-3 overflow-x-auto font-mono text-[12.5px] leading-[1.75]" aria-label="Policy as code">
            <code>
              <span className="block"><span className="text-[#9fe8ff]">agent</span>: quillon</span>
              <span className="block"><span className="text-[#9fe8ff]">grants</span>:</span>
              {SYSTEMS.map((s) => {
                const x = p[s.id];
                const modes = [x.read && "read", x.write && (x.ask ? "write (ask first)" : "write")].filter(Boolean) as string[];
                return (
                  <span key={s.id} className="block">
                    {"  "}<span className="text-[#9fe8ff]">{s.id}</span>:{" "}
                    {modes.length ? <span className={x.write && !x.ask ? "text-[#ffb454]" : "text-[#f2f1ec]"}>[{modes.join(", ")}]</span> : <span className="text-[#a3a6ae]">none</span>}
                  </span>
                );
              })}
            </code>
          </pre>
          <p className="mt-4 border-t border-[#262a33] pt-3 text-[0.9375rem] leading-snug">
            Quillon can read <b className="tnum"><NumberFlow value={totals.read} /></b> of 6 systems and write to <b className="tnum"><NumberFlow value={totals.write} /></b>.{" "}
            It stops to ask first on <b className="tnum"><NumberFlow value={totals.ask} /></b>
            {totals.free > 0 ? <> and writes without asking on <b className="tnum text-[#ffb454]"><NumberFlow value={totals.free} /></b></> : null}.
          </p>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{live}</p>
    </div>
  );
}
