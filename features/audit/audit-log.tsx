"use client";

import { useMemo, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { Toggle } from "@base-ui/react/toggle";
import { toast } from "sonner";
import { Download, Search, X, Eye, PenLine, ShieldCheck, Ban } from "lucide-react";
import clsx from "clsx";
import { AUDIT, KIND_LABEL, type AuditKind, type AuditEntry } from "@/lib/audit-data";
import { RunStrip } from "./run-strip";

const ICON = { read: Eye, write: PenLine, approve: ShieldCheck, decline: Ban } as const;
const TONE = { read: "text-[var(--ice)]", write: "text-[var(--warm)]", approve: "text-[var(--signal)]", decline: "text-[var(--mute)]" } as const;
const KINDS: AuditKind[] = ["read", "write", "approve", "decline"];

function toCsv(rows: AuditEntry[]) {
  const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
  return ["id,date,time,actor,kind,tool,detail,run", ...rows.map((r) => [r.id, "2026-12-14", r.time, r.who, r.kind, r.tool, q(r.what), r.run].join(","))].join("\n");
}

export function AuditLog() {
  const [q, setQ] = useState("");
  const [kinds, setKinds] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<"csv" | "json">("csv");
  const [scope, setScope] = useState<"filtered" | "all">("filtered");
  const [live, setLive] = useState("");

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return AUDIT.filter((r) => (kinds.length === 0 || kinds.includes(r.kind)) && (!needle || `${r.id} ${r.who} ${r.tool} ${r.what} ${r.run} ${KIND_LABEL[r.kind]}`.toLowerCase().includes(needle)));
  }, [q, kinds]);

  const shown = useMemo(() => new Set(rows.map((r) => r.id)), [rows]);

  const announce = (n: number) => setLive(`${n} ${n === 1 ? "entry" : "entries"} shown.`);

  const doExport = () => {
    const data = scope === "all" ? AUDIT : rows;
    const body = format === "csv" ? toCsv(data) : JSON.stringify(data.map((r) => ({ ...r, date: "2026-12-14" })), null, 2);
    const blob = new Blob([body], { type: format === "csv" ? "text/csv" : "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quillon-audit-2026-12-14.${format}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setOpen(false);
    toast.success(`Exported ${data.length} ${data.length === 1 ? "entry" : "entries"}`, { description: `quillon-audit-2026-12-14.${format}` });
  };

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--line)] p-3 sm:px-5">
        <label className="relative min-w-0 flex-1 basis-[220px]">
          <span className="sr-only">Search the audit log</span>
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--mute)]" />
          <input
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); announce(AUDIT.filter((r) => `${r.id} ${r.who} ${r.tool} ${r.what} ${r.run}`.toLowerCase().includes(e.target.value.trim().toLowerCase()) && (kinds.length === 0 || kinds.includes(r.kind))).length); }}
            placeholder="Search by person, tool or run"
            className="h-11 w-full rounded-[10px] border border-[#343946] bg-[#0d0f13] pl-9 pr-3 text-[16px] text-[var(--fg)] outline-none placeholder:text-[#7d818b] focus:border-[var(--signal)]"
          />
        </label>
        <ToggleGroup multiple value={kinds} onValueChange={(v) => { setKinds(v as string[]); }} aria-label="Filter by kind" className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => (
            <Toggle key={k} value={k} aria-label={KIND_LABEL[k]} className="chip inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border border-[#343946] px-3 text-[0.875rem] text-[var(--mute)]">
              {(() => { const I = ICON[k]; return <I size={14} aria-hidden="true" className={TONE[k]} />; })()}
              {KIND_LABEL[k]}
            </Toggle>
          ))}
        </ToggleGroup>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="btn btn-ghost"><Download size={16} aria-hidden="true" /> Export</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="dlg-backdrop z-[70]" />
            <Dialog.Popup className="dlg-popup fixed left-1/2 top-1/2 z-[71] w-[min(460px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 rounded-[16px] border border-[#343946] bg-[var(--s1)] p-5 text-[#f2f1ec] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Dialog.Title className="font-display text-[1.375rem] leading-tight tracking-[-0.02em]">Export the audit log</Dialog.Title>
                  <Dialog.Description className="mt-1 text-[0.9375rem] text-[#a3a6ae]">Each row has the actor, the tool, the detail and the run it belongs to.</Dialog.Description>
                </div>
                <Dialog.Close className="btn btn-ghost !px-3" aria-label="Close"><X size={16} aria-hidden="true" /></Dialog.Close>
              </div>
              <fieldset className="mt-5 border-0 p-0">
                <legend className="label mb-2 !text-[#a3a6ae]">Format</legend>
                <div className="grid grid-cols-2 gap-2">
                  {(["csv", "json"] as const).map((f) => (
                    <label key={f} className={clsx("flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border px-3 text-[0.9375rem]", format === f ? "border-[var(--signal-fill)] bg-[#151a0c]" : "border-[#343946]")}>
                      <input type="radio" name="fmt" value={f} checked={format === f} onChange={() => setFormat(f)} className="accent-[#c8f34b]" />
                      {f.toUpperCase()}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-4 border-0 p-0">
                <legend className="label mb-2 !text-[#a3a6ae]">Rows</legend>
                <div className="grid gap-2">
                  {([["filtered", `What I'm looking at (${rows.length})`], ["all", `Everything today (${AUDIT.length})`]] as const).map(([v, l]) => (
                    <label key={v} className={clsx("flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border px-3 text-[0.9375rem]", scope === v ? "border-[var(--signal-fill)] bg-[#151a0c]" : "border-[#343946]")}>
                      <input type="radio" name="scope" value={v} checked={scope === v} onChange={() => setScope(v)} className="accent-[#c8f34b]" />
                      {l}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-6 flex flex-wrap justify-end gap-2">
                <Dialog.Close className="btn btn-ghost">Cancel</Dialog.Close>
                <button type="button" onClick={doExport} className="btn btn-primary" disabled={scope === "filtered" && rows.length === 0}><Download size={16} aria-hidden="true" /> Download {format.toUpperCase()}</button>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      <RunStrip visible={shown} />
      <div className="audit-scroll scroll-y" tabIndex={0} role="region" aria-label="Audit log entries">
        <table className="w-full min-w-[640px] border-collapse text-left font-mono text-[12.5px] tnum">
          <caption className="sr-only">Audit log for Monday 14 December 2026, newest first</caption>
          <thead>
            <tr className="sticky top-0 bg-[var(--s1)] text-[var(--mute)]">
              {["Time", "Actor", "Kind", "Tool", "Detail", "Run"].map((h) => (
                <th key={h} scope="col" className="border-b border-[var(--line)] px-3 py-2.5 text-[11px] font-normal uppercase tracking-[0.08em] first:pl-4 last:pr-4 sm:first:pl-5 sm:last:pr-5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const I = ICON[r.kind];
              return (
                <tr key={r.id} className="border-b border-[var(--line)] last:border-b-0 align-top">
                  <td className="whitespace-nowrap px-3 py-2.5 first:pl-4 sm:first:pl-5">{r.time}</td>
                  <td className="whitespace-nowrap px-3 py-2.5">{r.who}</td>
                  <td className="whitespace-nowrap px-3 py-2.5"><span className={clsx("inline-flex items-center gap-1.5", TONE[r.kind])}><I size={13} aria-hidden="true" />{KIND_LABEL[r.kind]}</span></td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[var(--ice)]">{r.tool}</td>
                  <td className="px-3 py-2.5">{r.what}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[var(--mute)] last:pr-4 sm:last:pr-5">{r.run}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="font-display text-xl tracking-[-0.01em]">No entries match.</p>
            <button type="button" className="btn btn-ghost mt-4" onClick={() => { setQ(""); setKinds([]); }}>Clear search and filters</button>
          </div>
        ) : null}
      </div>
      <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-2.5 sm:px-5">
        <p className="label tnum">{rows.length} of {AUDIT.length} entries · Mon 14 Dec 2026</p>
        <p className="label hidden sm:block">Entries cannot be edited or removed</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{live}</p>
      <style>{`
        .audit-scroll { max-height: 420px; }
        .chip[data-pressed] { border-color: var(--signal-fill); background: #151a0c; color: var(--fg); }
        @media (hover: hover) and (pointer: fine) { .chip:hover { border-color: #5a5f6b; } }
      `}</style>
    </div>
  );
}
