import { TASKS, TASK_ORDER, type Task } from "@/lib/run-data";

/**
 * Tool time for one job: each step is a row, each call a segment, laid end to end in the order they run.
 * Waiting for a person is not on the axis (it is the person's time, not the tools'). The scale is shared by
 * all three jobs, so the bars compare. Every number comes from `calls[].ms`, the same figures the run prints.
 */

const STEP_MS = 500;
const longest = Math.max(...TASK_ORDER.map((id) => TASKS[id].steps.reduce((a, s) => a + s.calls.reduce((b, c) => b + c.ms, 0), 0)));
export const AXIS_MS = Math.ceil(longest / STEP_MS) * STEP_MS;
const TICKS = Array.from({ length: Math.floor(AXIS_MS / 1000) + 1 }, (_, i) => i * 1000);

const sec = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const pct = (ms: number) => `${(ms / AXIS_MS) * 100}%`;

export function summarise(task: Task) {
  let at = 0;
  const rows = task.steps.map((s, i) => {
    const total = s.calls.reduce((a, c) => a + c.ms, 0);
    const row = { n: i + 1, start: at, total, gate: !!s.gate, writes: s.calls.some((c) => c.mode === "write"), calls: s.calls.map((c, ci) => ({ ...c, from: at + s.calls.slice(0, ci).reduce((a, x) => a + x.ms, 0) })) };
    at += total;
    return row;
  });
  return { rows, total: at };
}

export function ToolTime({ task }: { task: Task }) {
  const { rows, total } = summarise(task);
  const top = rows.reduce((a, r) => (r.total > a.total ? r : a));
  const gated = rows.filter((r) => r.gate).map((r) => r.n);
  return (
    <figure className="tt m-0 mt-5 border-t border-[#262a33] pt-4">
      <figcaption className="font-mono text-[12px] leading-snug text-[#a3a6ae]">
        <span className="uppercase tracking-[0.08em]">Tool time</span>
        <span className="tnum"> · {total.toLocaleString("en-GB")} ms across {task.steps.length} steps, longest is step {top.n} at {top.total.toLocaleString("en-GB")} ms</span>
        {gated.length ? <span> · stops for approval before step {gated.join(", ")}</span> : null}
      </figcaption>
      <ol className="m-0 mt-3 list-none p-0">
        {rows.map((r) => (
          <li key={r.n} className="tt-row">
            <span className="font-mono text-[12px] text-[#a3a6ae] tnum">{r.n}</span>
            <span className="tt-track" aria-hidden="true" data-testid={`tt-${task.id}-${r.n}`}>
              {TICKS.map((t) => <i key={t} className="tt-tick" style={{ left: pct(t) }} />)}
              {r.gate ? <i className="tt-gate" style={{ left: pct(r.start) }} /> : null}
              {r.calls.map((c) => (
                <i key={c.tool} className={c.mode === "write" ? "tt-seg tt-w" : "tt-seg tt-r"} data-ms={c.ms} data-from={c.from} style={{ left: pct(c.from), width: pct(c.ms) }} />
              ))}
            </span>
            <span className="font-mono text-[12px] text-[#f2f1ec] tnum">{r.total.toLocaleString("en-GB")} ms<span className="sr-only">: {r.calls.map((c) => `${c.tool} ${c.ms} ms, ${c.mode === "write" ? "write" : "read"}`).join("; ")}{r.gate ? "; waits for approval before this step" : ""}</span></span>
          </li>
        ))}
        <li className="tt-row tt-axis" aria-hidden="true">
          <span />
          <span className="tt-track">{TICKS.map((t) => <i key={t} className="tt-tl tnum" style={{ left: pct(t) }}>{t / 1000} s</i>)}</span>
          <span />
        </li>
      </ol>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-[#a3a6ae]" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5"><i className="tt-key tt-r" />Reads</span>
        <span className="inline-flex items-center gap-1.5"><i className="tt-key tt-w" />Writes</span>
        <span className="inline-flex items-center gap-1.5"><i className="tt-key tt-gate-key" />Approval first</span>
      </p>
    </figure>
  );
}

/** One copy of the chart's styles for the page, so each figure does not repeat them. */
export function ToolTimeStyles() {
  return (
    <style>{`
      .tt-row { display: grid; grid-template-columns: 1rem minmax(0, 1fr) 4.5rem; align-items: center; column-gap: 10px; height: 24px; }
      .tt-row > :last-child { text-align: right; }
      .tt-track { position: relative; height: 100%; display: block; }
      .tt-tick { position: absolute; top: 0; bottom: 0; width: 1px; background: #262a33; }
      .tt-seg { position: absolute; top: 6px; height: 12px; box-sizing: border-box; border-right: 2px solid #0d0f13; }
      .tt-r { background: #9fe8ff; }
      .tt-w { background-color: #ffb454; background-image: repeating-linear-gradient(135deg, transparent 0 3px, rgba(13,15,19,.55) 3px 5px); }
      .tt-gate { position: absolute; top: 2px; bottom: 2px; width: 2px; margin-left: -4px; background: #ffb454; }
      .tt-axis { height: 18px; }
      .tt-tl { position: absolute; top: 3px; font-style: normal; font-family: var(--font-mono); font-size: 11px; line-height: 1; color: #a3a6ae; transform: translateX(-50%); white-space: nowrap; }
      .tt-axis .tt-track > .tt-tl:first-child { transform: none; }
      .tt-key { display: inline-block; width: 14px; height: 10px; }
      .tt-gate-key { width: 2px; height: 14px; background: #ffb454; margin-inline: 6px; }
      @media (max-width: 479px) { .tt-row { grid-template-columns: 1rem minmax(0, 1fr) 4rem; column-gap: 8px; } }
    `}</style>
  );
}
