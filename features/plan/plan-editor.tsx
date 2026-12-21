"use client";

import { useMemo, useState } from "react";
import { Switch } from "@base-ui/react/switch";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUp, AlertTriangle, Check } from "lucide-react";
import clsx from "clsx";

type PStep = { id: string; text: string; tools: string[]; writes: boolean };

const INITIAL: PStep[] = [
  { id: "collect", text: "Collect the invoices received in November", tools: ["inbox.list", "files.read_pdf"], writes: false },
  { id: "match", text: "Match each invoice to a ledger entry", tools: ["ledger.query", "match.pairs"], writes: false },
  { id: "draft", text: "Draft adjustments for the three differences", tools: ["ledger.draft_adjustments"], writes: false },
  { id: "post", text: "Post the matches and adjustments to the ledger", tools: ["ledger.post"], writes: true },
  { id: "notify", text: "Send the summary to finance", tools: ["notify.send"], writes: true },
];

export function PlanEditor() {
  const reduced = !!useReducedMotion();
  const [steps, setSteps] = useState(INITIAL);
  const [ask, setAsk] = useState<Record<string, boolean>>({ post: true, notify: false });
  const [live, setLive] = useState("");

  const pos = (id: string) => steps.findIndex((s) => s.id === id);
  const checks = useMemo(() => {
    const out: { id: string; text: string }[] = [];
    if (pos("post") < pos("draft")) out.push({ id: "post", text: "Post runs before the adjustments it posts. Move it after “Draft adjustments”." });
    if (pos("post") < pos("match")) out.push({ id: "post", text: "Post runs before matching. Nothing has been matched yet." });
    if (pos("notify") < pos("post")) out.push({ id: "notify", text: "The summary is sent before anything is posted." });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [steps]);

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= steps.length) return;
    const next = [...steps];
    [next[i], next[j]] = [next[j], next[i]];
    setSteps(next);
    setLive(`${steps[i].text} moved to step ${j + 1} of ${steps.length}.`);
  };

  return (
    <div className="panel overflow-hidden">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="min-w-0 p-4 sm:p-5 lg:border-r lg:border-[var(--line)]">
          <p className="label tnum">Plan · reconcile supplier invoices · draft 4</p>
          <ol className="m-0 mt-3 grid list-none gap-2 p-0">
            {steps.map((s, i) => {
              const warn = checks.some((c) => c.id === s.id);
              return (
                <motion.li
                  key={s.id}
                  layout={reduced ? false : "position"}
                  transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                  className={clsx("rounded-[10px] border p-3", warn ? "border-[#7a5726] bg-[#1d170e]" : "border-[var(--line)] bg-[#0f1116]")}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--s2)] font-mono text-[11px] tnum">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.9375rem] font-semibold leading-snug">{s.text}</p>
                      <p className="mt-1 flex flex-wrap gap-x-3 font-mono text-[12px]">
                        {s.tools.map((t) => (
                          <span key={t} className={s.writes ? "text-[var(--warm)]" : "text-[var(--ice)]"}>{t}</span>
                        ))}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center">
                      <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move “${s.text}” up`} className="grid size-11 place-items-center rounded-md text-[var(--mute)] disabled:opacity-30 hv-fg"><ArrowUp size={16} aria-hidden="true" /></button>
                      <button type="button" onClick={() => move(i, 1)} disabled={i === steps.length - 1} aria-label={`Move “${s.text}” down`} className="grid size-11 place-items-center rounded-md text-[var(--mute)] disabled:opacity-30 hv-fg"><ArrowDown size={16} aria-hidden="true" /></button>
                    </div>
                  </div>
                  <div className="mt-2 flex min-h-11 items-center justify-between gap-3 border-t border-[var(--line)] pl-9 pt-1">
                    <span id={`ask-${s.id}`} className="text-[0.8125rem] text-[var(--mute)]">
                      {s.id === "post" ? "Ask before this step (required for ledger writes)" : "Ask before this step"}
                    </span>
                    <Switch.Root
                      checked={!!ask[s.id]}
                      disabled={s.id === "post"}
                      onCheckedChange={(v) => {
                        setAsk((a) => ({ ...a, [s.id]: v }));
                        setLive(`${s.text}: ${v ? "will ask before running" : "runs without asking"}.`);
                      }}
                      aria-labelledby={`ask-${s.id}`}
                      className="sw group relative inline-flex h-11 w-14 shrink-0 items-center justify-center rounded-md"
                    >
                      <span className="sw-track"><Switch.Thumb className="sw-thumb" /></span>
                    </Switch.Root>
                  </div>
                </motion.li>
              );
            })}
          </ol>
          <div className="mt-3 min-h-[52px]" aria-live="polite">
            {checks.length === 0 ? (
              <p className="flex items-center gap-2 text-[0.875rem] text-[var(--signal)]"><Check size={15} aria-hidden="true" /> Plan checks passed: every write has a read before it.</p>
            ) : (
              checks.map((c, i) => (
                <p key={i} className="flex items-start gap-2 text-[0.875rem] text-[var(--warm)]"><AlertTriangle size={15} aria-hidden="true" className="mt-1 shrink-0" /> {c.text}</p>
              ))
            )}
          </div>
        </div>
        <div className="min-w-0 bg-[#0d0f13] p-4 sm:p-5">
          <p className="label">plan.yaml · updates as you edit</p>
          <pre className="mt-3 overflow-x-auto font-mono text-[12.5px] leading-[1.75]" aria-label="Plan as code">
            <code>
              <Line k="task" v="reconcile-supplier-invoices" />
              <Line k="steps" />
              {steps.map((s) => (
                <span key={s.id} className="block">
                  <span className="text-[var(--mute)]">{"  - "}</span><span className="text-[var(--ice)]">id</span>: {s.id}
                  {"\n"}<span className="text-[var(--mute)]">{"    "}</span><span className="text-[var(--ice)]">tools</span>: [{s.tools.join(", ")}]
                  {"\n"}<span className="text-[var(--mute)]">{"    "}</span><span className="text-[var(--ice)]">approval</span>: <span className={ask[s.id] ? "text-[var(--warm)]" : "text-[var(--mute)]"}>{ask[s.id] ? "required" : "none"}</span>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{live}</p>
      <style>{`
        .sw-track { position: relative; display: block; width: 40px; height: 24px; border-radius: 999px; background: #2a2f3a; border: 1px solid #4a4f5b; transition: background-color 140ms var(--ease-out), border-color 140ms var(--ease-out); }
        .sw[data-checked] .sw-track { background: var(--signal-fill); border-color: var(--signal-fill); }
        .paper .sw[data-checked] .sw-track { background: var(--ink); border-color: var(--ink); }
        .sw[data-disabled] { opacity: 0.6; }
        .sw-thumb { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 999px; background: #f2f1ec; transition: transform 160ms var(--ease-out); }
        .sw[data-checked] .sw-thumb { transform: translateX(16px); background: var(--ink); }
        .paper .sw[data-checked] .sw-thumb { background: var(--paper); }
        .sw:focus-visible { outline: 2px solid var(--signal); outline-offset: 0; }
        .paper .sw:focus-visible { outline-color: var(--ink); }
        @media (hover: hover) and (pointer: fine) { .hv-fg:not(:disabled):hover { color: var(--fg); background: var(--s2); } }
        @media (prefers-reduced-motion: reduce) { .sw-track, .sw-thumb { transition: none; } }
      `}</style>
    </div>
  );
}

function Line({ k, v }: { k: string; v?: string }) {
  return (
    <span className="block">
      <span className="text-[var(--ice)]">{k}</span>:{v ? <> {v}</> : null}
    </span>
  );
}
