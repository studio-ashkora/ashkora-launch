"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import NumberFlow from "@number-flow/react";
import clsx from "clsx";
import { Check, X, RotateCcw } from "lucide-react";
import dynamic from "next/dynamic";
import { APPROVALS, type Approval } from "@/lib/inbox-data";

// Loaded only when the inbox is emptied, so the figure stays out of the page's first load. The box is reserved by its own aspect ratio.
const EmptyFigure = dynamic(() => import("./empty-figure"), { ssr: false, loading: () => <div className="mx-auto aspect-[5/4] w-[240px] max-w-full" aria-hidden="true" /> });

type Decision = "approved" | "rejected";

export function ApprovalInbox() {
  const reduced = !!useReducedMotion();
  const [decided, setDecided] = useState<Record<string, Decision>>({});
  const [order, setOrder] = useState<string[]>(APPROVALS.map((a) => a.id));
  const [cursor, setCursor] = useState(0);
  const [live, setLive] = useState("");
  const [lastId, setLastId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const pending = useMemo(() => order.filter((id) => !decided[id]), [order, decided]);
  const approved = Object.values(decided).filter((d) => d === "approved").length;
  const rejected = Object.values(decided).filter((d) => d === "rejected").length;
  const byId = useMemo(() => Object.fromEntries(APPROVALS.map((a) => [a.id, a])) as Record<string, Approval>, []);
  const idx = Math.min(cursor, Math.max(0, pending.length - 1));
  const current = pending[idx] ? byId[pending[idx]] : null;

  const move = useCallback(
    (d: number) => {
      if (!pending.length) return;
      const n = (idx + d + pending.length) % pending.length;
      setCursor(n);
      setLive(`${byId[pending[n]].title}, ${n + 1} of ${pending.length}`);
    },
    [pending, idx, byId],
  );

  const decide = useCallback(
    (kind: Decision) => {
      if (!current) return;
      setDecided((d) => ({ ...d, [current.id]: kind }));
      setLastId(current.id);
      const left = pending.length - 1;
      setLive(`${current.title} ${kind}. ${left} ${left === 1 ? "approval" : "approvals"} waiting.`);
    },
    [current, pending.length],
  );

  const undo = useCallback(() => {
    if (!lastId) return;
    setDecided((d) => {
      const n = { ...d };
      delete n[lastId];
      return n;
    });
    setLive(`${byId[lastId].title} is back in the inbox. ${pending.length + 1} waiting.`);
    setLastId(null);
  }, [lastId, byId, pending.length]);

  const reset = () => {
    setDecided({});
    setOrder(APPROVALS.map((a) => a.id));
    setCursor(0);
    setLastId(null);
    setLive("Inbox reset. 6 approvals waiting.");
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement;
    if (t.closest("button") && (e.key === "Enter" || e.key === " ")) return;
    const k = e.key.toLowerCase();
    if (k === "j" || k === "arrowdown") (e.preventDefault(), move(1));
    else if (k === "k" || k === "arrowup") (e.preventDefault(), move(-1));
    else if (k === "a") (e.preventDefault(), decide("approved"));
    else if (k === "r") (e.preventDefault(), decide("rejected"));
    else if (k === "u" && lastId) (e.preventDefault(), undo());
  };

  // keep the focused row in view inside the list scroller
  useEffect(() => {
    const box = listRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-id="${pending[idx]}"]`);
    if (!box || !el) return;
    // scroll only the list, never the page
    const top = el.offsetTop - box.offsetTop;
    if (top < box.scrollTop) box.scrollTop = top;
    else if (top + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + el.offsetHeight - box.clientHeight;
  }, [idx, pending]);

  return (
    <div className="panel overflow-hidden" onKeyDown={onKey}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--line)] px-4 py-3 sm:px-5">
        <h3 className="font-display text-[1.0625rem] tracking-[-0.01em]">Approvals</h3>
        <dl className="m-0 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[12.5px]">
          <Count label="Waiting" value={pending.length} tone="text-[var(--warm)]" />
          <Count label="Approved" value={approved} tone="text-[var(--signal)]" />
          <Count label="Rejected" value={rejected} tone="text-[var(--mute)]" />
        </dl>
        <div className="ml-auto flex items-center gap-2">
          {lastId ? (
            <button type="button" onClick={undo} className="btn btn-ghost !min-h-11 !px-3 text-[0.8125rem]">
              <RotateCcw size={14} aria-hidden="true" /> Undo
            </button>
          ) : null}
          {approved + rejected > 0 ? (
            <button type="button" onClick={reset} className="btn btn-ghost !min-h-11 !px-3 text-[0.8125rem]">Reset</button>
          ) : null}
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div
          ref={listRef}
          role={pending.length ? "listbox" : undefined}
          tabIndex={pending.length ? 0 : -1}
          aria-label={pending.length ? "Waiting approvals. Use J and K to move, A to approve, R to reject." : undefined}
          aria-activedescendant={current ? `ap-${current.id}` : undefined}
          className={clsx("inbox-list scroll-y relative min-w-0 border-b border-[var(--line)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--signal)] lg:border-b-0 lg:border-r", !pending.length && "inbox-empty")}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {pending.map((id, i) => {
              const a = byId[id];
              const sel = i === idx;
              return (
                <motion.div
                  key={id}
                  id={`ap-${id}`}
                  data-id={id}
                  role="option"
                  aria-selected={sel}
                  layout={reduced ? false : "position"}
                  initial={false}
                  exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: decided[id] === "rejected" ? -24 : 24, transition: { duration: 0.16 } }}
                  transition={{ type: "spring", duration: 0.28, bounce: 0 }}
                  onClick={() => setCursor(i)}
                  className={clsx("grid min-h-[68px] cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-[var(--line)] px-4 py-3 last:border-b-0 sm:px-5", sel ? "bg-[var(--s2)]" : "bg-transparent")}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[0.9375rem] font-semibold">{a.title}</p>
                    <p className="mt-0.5 truncate font-mono text-[12px] text-[var(--mute)]">{a.system} · {a.action}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[12px] text-[var(--mute)] tnum">{a.age}</p>
                    <RiskPill risk={a.risk} />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {pending.length === 0 ? (
            <div className="grid min-h-[300px] place-items-center px-6 text-center">
              <div>
                <EmptyFigure />
                <p className="mt-1 font-display text-xl tracking-[-0.01em]">Nothing is waiting on you.</p>
                <p className="mt-1 text-[0.9375rem] text-[var(--mute)]">{approved} approved, {rejected} rejected. Every decision is in the audit log with your name on it.</p>
              </div>
            </div>
          ) : null}
        </div>
        <div className="min-w-0 px-4 py-4 sm:px-5 sm:py-5">
          {current ? (
            <div key={current.id} className={clsx(!reduced && "rise")}>
              <p className="label tnum">{current.id} · from {current.requester}</p>
              <h4 className="mt-2 font-display text-[1.375rem] leading-tight tracking-[-0.02em]">{current.title}</h4>
              <p className="mt-1 font-mono text-[12.5px] text-[var(--warm)]">{current.system} · {current.action}</p>
              <p className="label mb-2 mt-5">If you approve</p>
              <ul className="m-0 grid list-none gap-2 p-0">
                {current.effect.map((e) => (
                  <li key={e} className="flex gap-2.5 text-[0.9375rem]"><span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[var(--warm)]" />{e}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" onClick={() => decide("approved")} className="btn btn-primary">
                  <Check size={16} aria-hidden="true" /> Approve <span className="kbd !bg-black/10 !text-[var(--ink)] !border-black/30" aria-hidden="true">A</span>
                </button>
                <button type="button" onClick={() => decide("rejected")} className="btn btn-ghost">
                  <X size={16} aria-hidden="true" /> Reject <span className="kbd" aria-hidden="true">R</span>
                </button>
              </div>
            </div>
          ) : (
            <p className="py-10 text-[0.9375rem] text-[var(--mute)]">Select an approval to see what it would change.</p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] bg-[#0f1116] px-4 py-3 text-[0.8125rem] text-[var(--mute)] sm:px-5">
        <span className="inline-flex items-center gap-1.5"><span className="kbd">J</span><span className="kbd">K</span> move</span>
        <span className="inline-flex items-center gap-1.5"><span className="kbd">A</span> approve</span>
        <span className="inline-flex items-center gap-1.5"><span className="kbd">R</span> reject</span>
        <span className="inline-flex items-center gap-1.5"><span className="kbd">U</span> undo</span>
        <span className="ml-auto hidden sm:inline">Tab to the list, then type.</span>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{live}</p>
      <style>{`.inbox-list { height: min(60dvh, 408px); } .inbox-empty { overscroll-behavior: auto; }`}</style>
    </div>
  );
}

function Count({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <dt className="text-[var(--mute)]">{label}</dt>
      <dd className={clsx("m-0 tnum", tone)}><NumberFlow value={value} /></dd>
    </div>
  );
}

function RiskPill({ risk }: { risk: Approval["risk"] }) {
  const m = { low: ["Low", "text-[var(--mute)]"], medium: ["Medium", "text-[var(--ice)]"], high: ["High", "text-[var(--warm)]"] } as const;
  return <span className={clsx("mt-0.5 inline-block font-mono text-[11px] uppercase tracking-[0.08em]", m[risk][1])}>{m[risk][0]}</span>;
}
