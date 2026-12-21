"use client";

import { useEffect, useRef, useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronRight, CornerDownLeft, RotateCcw, ShieldAlert, X, StepForward } from "lucide-react";
import clsx from "clsx";
import { TASKS, TASK_ORDER, APPROVER, RUN_DATE, type TaskId } from "@/lib/run-data";
import { useUi } from "@/lib/ui-store";
import { useRun } from "./use-run";
import { Typed } from "./typed";
import { AuditPanel } from "./audit-panel";

const spring = { type: "spring", duration: 0.28, bounce: 0 } as const;

export function RunWindow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const approveRef = useRef<HTMLButtonElement>(null);
  const [inView, setInView] = useState(true);
  const run = useRun("invoices", inView);
  const { task, view, runKey, reduced } = run;
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [announce, setAnnounce] = useState("");
  const runRequest = useUi((s) => s.runRequest);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The command menu can start a task.
  const lastNonce = useRef(0);
  const chooseTask = run.chooseTask;
  useEffect(() => {
    if (runRequest && runRequest.nonce !== lastNonce.current) {
      lastNonce.current = runRequest.nonce;
      chooseTask(runRequest.task);
    }
  }, [runRequest, chooseTask]);

  useEffect(() => setOpen({}), [runKey]);

  // When the gate opens and the visitor is working inside the window, hand focus to Approve.
  useEffect(() => {
    if (view.pendingGate === null) return;
    setAnnounce(`Needs approval. ${task.steps[view.pendingGate].gate!.detail} Press Enter to approve.`);
    const active = document.activeElement;
    if (rootRef.current && active && rootRef.current.contains(active)) approveRef.current?.focus({ preventScroll: true });
  }, [view.pendingGate, task]);

  useEffect(() => {
    if (view.finished) setAnnounce(task.closing);
    else if (view.declined) setAnnounce(task.declined);
  }, [view.finished, view.declined, task]);

  // Enter approves when nothing else has focus (the page itself), as long as the window is on screen.
  const approve = run.approve;
  useEffect(() => {
    if (view.pendingGate === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.defaultPrevented) return;
      const a = document.activeElement;
      if (a && a !== document.body && a !== rootRef.current) return;
      if (!inView || useUi.getState().commandOpen) return;
      e.preventDefault();
      approve();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view.pendingGate, inView, approve]);

  // The plan pane follows the newest line unless the visitor has scrolled up to read.
  const planRef = useRef<HTMLElement>(null);
  const pinned = useRef(true);
  useEffect(() => {
    const el = planRef.current;
    if (!el) return;
    if (run.cursor <= 1) {
      pinned.current = true;
      el.scrollTop = 0;
      return;
    }
    if (!pinned.current) return;
    const id = requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight - el.clientHeight, behavior: reduced ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [run.cursor, reduced]);
  const onPlanScroll = (e: React.UIEvent<HTMLElement>) => {
    const el = e.currentTarget;
    pinned.current = el.scrollHeight - el.clientHeight - el.scrollTop < 48;
  };

  const totalMs = (si: number) => task.steps[si].calls.reduce((a, c) => a + c.ms, 0);
  const statusText = view.finished ? "Complete" : view.declined ? "Stopped" : view.pendingGate !== null ? "Waiting for approval" : "Running";

  return (
    <div ref={rootRef} tabIndex={-1} id="run" className="run-root relative overflow-hidden rounded-[16px] border border-[#2c313c] bg-[#0d0f13] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] outline-none" aria-label="Quillon run window" role="region">
      <Tabs.Root value={run.taskId} onValueChange={(v) => run.chooseTask(v as TaskId)}>
        <div className="flex min-w-0 items-center gap-x-4 border-b border-[var(--line)] bg-[#101217] pl-3 pr-2 sm:pl-4">
          <Tabs.List aria-label="Choose a task" className="relative -mb-px flex min-w-0 shrink overflow-x-auto [scrollbar-width:none]">
            {TASK_ORDER.map((id) => (
              <Tabs.Tab key={id} value={id} className="run-tab relative flex min-h-12 shrink-0 items-center whitespace-nowrap px-3 text-[0.875rem] text-[var(--mute)] outline-none data-[selected]:text-[var(--fg)]">
                <span className="sm:hidden">{TASKS[id].short}</span>
                <span className="hidden sm:inline">{TASKS[id].tab}</span>
              </Tabs.Tab>
            ))}
            <Tabs.Indicator className="run-ind absolute bottom-0 left-0 h-[2px] bg-[var(--signal-fill)]" />
          </Tabs.List>
          <div className="ml-auto flex items-center gap-3 py-1">
            <span className="label hidden items-center gap-2 lg:inline-flex" aria-hidden="true">
              <StatusDot status={statusText} reduced={reduced} />
              <span className="tnum">{statusText}</span>
            </span>
            {run.manual && !run.ended ? (
              <button type="button" onClick={run.stepForward} disabled={run.atGate} className="btn btn-ghost !min-h-11 !px-3 text-[0.8125rem]">
                <StepForward size={15} aria-hidden="true" /> Next step
              </button>
            ) : null}
            <button type="button" onClick={run.runAgain} aria-label="Run again" className="btn btn-ghost !min-h-11 !min-w-11 !px-3 text-[0.8125rem]">
              <RotateCcw size={15} aria-hidden="true" /> <span className="hidden sm:inline">Run again</span>
            </button>
          </div>
        </div>
        <Tabs.Panel value={run.taskId} className="outline-none" keepMounted={false}>
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <section ref={planRef} onScroll={onPlanScroll} aria-label="Plan and tool calls" tabIndex={0} className="run-plan scroll-y relative min-w-0 px-4 pb-5 pt-4 sm:px-5 lg:border-r lg:border-[var(--line)]">
              <div className="flex items-start gap-3">
                <span className="mt-[3px] grid size-6 shrink-0 place-items-center rounded-full bg-[#2a2f3a] font-mono text-[10px] text-[var(--fg)]" aria-hidden="true">{APPROVER.initials}</span>
                <div className="min-w-0">
                  <p className="label mb-1 tnum">{APPROVER.name} · {RUN_DATE}, 09:41</p>
                  <p className="font-display text-[1.125rem] leading-snug tracking-[-0.01em] sm:text-[1.25rem]">
                    <Typed key={`p${runKey}-${task.id}`} text={task.prompt} cps={70} instant={reduced} />
                  </p>
                </div>
              </div>
              <p className="label mb-2 mt-5">Plan · {task.steps.length} steps</p>
              <ol className="m-0 list-none p-0">
                {task.steps.map((step, si) => {
                  const sv = view.steps[si];
                  // A step is drawn only once it has started, so nothing below an unfolding step can be pushed down.
                  if (!sv) return null;
                  const status = sv.status;
                  const canToggle = status === "done";
                  const expanded = status === "running" || status === "gate" || status === "held" || !!open[si];
                  const calls = (
                    <div className="pb-3 pl-9">
                      {step.gate && (status === "gate" || status === "held" || sv.approved) ? (
                        <Gate gate={step.gate} status={status} approved={sv.approved} reduced={reduced} approveRef={approveRef} onApprove={run.approve} onDecline={run.decline} />
                      ) : null}
                      <ul className="m-0 grid list-none gap-1.5 p-0">
                        {step.calls.map((c, ci) => {
                          const cv = sv.calls[ci];
                          if (!cv) return null;
                          return (
                            <li key={ci} className={clsx("rounded-[8px] border border-[var(--line)] bg-[#12141a] px-3 py-2 font-mono text-[12.5px] leading-[1.55]", !reduced && "rise")}>
                              <div className="flex min-w-0 items-baseline gap-2">
                                <span className={c.mode === "write" ? "text-[var(--warm)]" : "text-[var(--ice)]"}>{c.tool}</span>
                                <span className="min-w-0 flex-1 truncate text-[var(--mute)]">{c.args}</span>
                                <span className="shrink-0 text-[var(--mute)] tnum">{cv.status === "done" ? `${c.ms} ms` : <Spinner reduced={reduced} />}</span>
                              </div>
                              {cv.status === "done" ? (
                                <div className={clsx("flex gap-2 text-[var(--fg)]", !reduced && "rise")}>
                                  <span aria-hidden="true" className="text-[var(--signal)]">→</span>
                                  <span className="min-w-0">{c.result}</span>
                                </div>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                  return (
                    <li key={`${runKey}-${task.id}-${si}`} className={clsx("border-t border-[var(--line)] first:border-t-0", !reduced && "rise")}>
                      <div className="flex min-h-11 items-center gap-3">
                        <StepIcon status={status} reduced={reduced} />
                        {canToggle ? (
                          <button type="button" aria-expanded={expanded} onClick={() => setOpen((o) => ({ ...o, [si]: !o[si] }))} className="step-toggle flex min-h-11 min-w-0 flex-1 items-center gap-2 text-left text-[0.9375rem]">
                            <span className="min-w-0 flex-1 py-2 leading-snug">{step.title}</span>
                            <span className="font-mono text-[12px] text-[var(--mute)] tnum">{totalMs(si).toLocaleString("en-GB")} ms</span>
                            <ChevronRight size={15} aria-hidden="true" className="shrink-0 text-[var(--mute)] transition-transform duration-200" style={{ transform: expanded ? "rotate(90deg)" : "none" }} />
                          </button>
                        ) : (
                          <span className="min-w-0 flex-1 py-2 text-[0.9375rem] leading-snug">{step.title}</span>
                        )}
                      </div>
                      {canToggle ? (
                        // Only a finished step the visitor opens or closes animates its height (a response to their press).
                        <AnimatePresence initial={false}>
                          {expanded ? (
                            <motion.div key="calls" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
                              {calls}
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      ) : expanded ? (
                        // A live step grows only at its own bottom edge, and closes in the same frame it finishes.
                        <div>{calls}</div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
              {view.finished || view.declined ? (
                <p className={clsx("mt-3 flex items-start gap-2 rounded-[8px] border px-3 py-2.5 text-[0.9375rem]", view.declined ? "border-[#3a3f4b] text-[var(--mute)]" : "border-[#3d4a1a] bg-[#151a0c] text-[var(--fg)]", !reduced && "rise")}>
                  {view.declined ? <X size={17} aria-hidden="true" className="mt-0.5 shrink-0" /> : <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--signal)]" />}
                  {view.declined ? task.declined : task.closing}
                </p>
              ) : null}
            </section>
            <AuditPanel rows={view.audit} runKey={`${runKey}-${task.id}`} reduced={reduced} />
          </div>
        </Tabs.Panel>
      </Tabs.Root>
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
      <style>{`
        .run-plan { height: clamp(360px, 54dvh, 480px); }
        @media (min-width: 1024px) { .run-plan { height: clamp(400px, calc(100dvh - 330px), 540px); } }
        .run-ind { width: var(--active-tab-width); transform: translateX(var(--active-tab-left)); transition: transform 220ms var(--ease-out), width 220ms var(--ease-out); }
        .run-tab:focus-visible { outline: 2px solid var(--signal); outline-offset: -4px; }
        .step-toggle { border-radius: 6px; }
        @media (hover: hover) and (pointer: fine) { .run-tab:hover { color: var(--fg); } .step-toggle:hover span:first-child { color: #fff; } }
        @media (prefers-reduced-motion: reduce) { .run-ind { transition: none; } }
      `}</style>
    </div>
  );
}

function Gate({ gate: run, status, approved, reduced, approveRef, onApprove, onDecline }: { gate: NonNullable<(typeof TASKS)[TaskId]["steps"][number]["gate"]>; status: string; approved: boolean; reduced: boolean; approveRef: React.RefObject<HTMLButtonElement | null>; onApprove: () => void; onDecline: () => void }) {
  const live = status === "gate";
  return (
    <div className={clsx("mb-2 rounded-[10px] border px-3.5 py-3", live ? "border-[#7a5726] bg-[#1d170e]" : "border-[var(--line)] bg-[#12141a]", live && !reduced && "gate-live")}>
      <div className="flex items-start gap-2.5">
        <ShieldAlert size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--warm)]" />
        <div className="min-w-0 flex-1">
          <p className="text-[0.9375rem] font-semibold text-[var(--warm)]">{run.title}</p>
          <p className="mt-1 text-[0.875rem] leading-snug text-[var(--fg)]">{run.detail}</p>
          <p className="mt-1.5 break-words font-mono text-[12px] text-[var(--mute)]">{run.writes}</p>
          {live ? (
            <div className="mt-3 flex flex-wrap gap-2">
              <button ref={approveRef} type="button" onClick={onApprove} className="btn btn-warm !min-h-11">
                {run.approve}
                <span className="inline-flex items-center gap-1 rounded-[4px] bg-black/15 px-1.5 py-0.5 font-mono text-[11px]" aria-hidden="true">
                  <CornerDownLeft size={11} /> Enter
                </span>
              </button>
              <button type="button" onClick={onDecline} className="btn btn-ghost !min-h-11">Decline</button>
            </div>
          ) : (
            <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--fg)]">
              {approved ? <Check size={13} aria-hidden="true" className="text-[var(--signal)]" /> : <X size={13} aria-hidden="true" />}
              {approved ? `Approved by ${APPROVER.handle}` : `Declined by ${APPROVER.handle}`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function StepIcon({ status, reduced }: { status: string; reduced: boolean }) {
  if (status === "done") return <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--signal-fill)] text-[var(--ink)]" role="img" aria-label="Done"><Check size={14} strokeWidth={2.6} /></span>;
  if (status === "gate") return <span className="grid size-6 shrink-0 place-items-center rounded-full border border-[var(--warm)] text-[var(--warm)]" role="img" aria-label="Needs approval"><ShieldAlert size={13} /></span>;
  if (status === "held") return <span className="grid size-6 shrink-0 place-items-center rounded-full border border-[#4a4f5b] text-[var(--mute)]" role="img" aria-label="Stopped"><X size={13} /></span>;
  if (status === "running") return <span className="grid size-6 shrink-0 place-items-center" role="img" aria-label="Running"><Spinner reduced={reduced} /></span>;
  return <span className="grid size-6 shrink-0 place-items-center" role="img" aria-label="Not started"><span className="size-2 rounded-full border border-[#5a5f6b]" /></span>;
}

function Spinner({ reduced }: { reduced: boolean }) {
  return (
    <span className={clsx("inline-block size-3.5 rounded-full border-[1.5px] border-[#3a3f4b] border-t-[var(--signal)]", !reduced && "spin")} aria-label="Working" role="img" />
  );
}

function StatusDot({ status }: { status: string; reduced?: boolean }) {
  const c = status === "Complete" ? "var(--signal)" : status === "Waiting for approval" ? "var(--warm)" : status === "Stopped" ? "var(--mute)" : "var(--ice)";
  return <span className="size-2 rounded-full" style={{ background: c }} />;
}
