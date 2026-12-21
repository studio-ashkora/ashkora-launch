import clsx from "clsx";
import { AUDIT, KIND_LABEL, type AuditKind } from "@/lib/audit-data";

/**
 * The day's runs as lanes. Every number here is derived from the same AUDIT rows the table below prints:
 * a mark is one entry, placed at its time in seconds from the run's first entry, and the band is the gap
 * between the last entry before a decision and the decision itself. Entries logged in the same second sit
 * one above the other, so every mark is at its true time.
 */

const sec = (t: string) => {
  const [h, m, s] = t.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};

type Mark = { id: string; kind: AuditKind; at: number; dy: number };
type Lane = { run: string; start: string; span: number; marks: Mark[]; wait: { from: number; to: number; kind: AuditKind } | null };

const chrono = [...AUDIT].reverse();
const runs = [...new Set(chrono.map((e) => e.run))];

export const LANES: Lane[] = runs.map((run) => {
  const rows = chrono.filter((e) => e.run === run);
  const t0 = sec(rows[0].time);
  const marks: Mark[] = rows.map((e) => {
    const at = sec(e.time) - t0;
    const same = rows.filter((x) => sec(x.time) - t0 === at);
    return { id: e.id, kind: e.kind, at, dy: (same.indexOf(e) - (same.length - 1) / 2) * 9 };
  });
  const decision = marks.find((m) => m.kind === "approve" || m.kind === "decline");
  const before = decision ? marks.filter((m) => m.at < decision.at).sort((a, b) => b.at - a.at)[0] : undefined;
  return {
    run,
    start: rows[0].time,
    span: marks[marks.length - 1].at,
    marks,
    wait: decision && before ? { from: before.at, to: decision.at, kind: decision.kind } : null,
  };
});

const STEP = 4;
export const AXIS_MAX = Math.ceil(Math.max(...LANES.map((l) => l.span)) / STEP) * STEP;
const TICKS = Array.from({ length: AXIS_MAX / STEP + 1 }, (_, i) => i * STEP);

const waits = LANES.flatMap((l) => (l.wait ? [l.wait.to - l.wait.from] : []));
const approved = LANES.filter((l) => l.marks.some((m) => m.kind === "approve")).length;
const declined = LANES.filter((l) => l.marks.some((m) => m.kind === "decline")).length;
export const SUMMARY = `${LANES.length} runs on Mon 14 Dec 2026, each spanning ${Math.min(...LANES.map((l) => l.span))} to ${Math.max(...LANES.map((l) => l.span))} seconds from its first entry to its last. ${approved} ${approved === 1 ? "run was" : "runs were"} approved and ${declined} declined, each decision coming ${Math.min(...waits)} to ${Math.max(...waits)} seconds after the entry before it.`;

const TONE: Record<AuditKind, string> = { read: "text-[var(--ice)]", write: "text-[var(--warm)]", approve: "text-[var(--signal)]", decline: "text-[var(--mute)]" };

function Glyph({ kind, className, style }: { kind: AuditKind; className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" focusable="false" className={clsx(TONE[kind], className)} style={style}>
      {kind === "read" ? <circle cx="5" cy="5" r="3.3" fill="none" stroke="currentColor" strokeWidth="1.6" /> : null}
      {kind === "write" ? <rect x="1.5" y="1.5" width="7" height="7" rx="1.4" fill="currentColor" /> : null}
      {kind === "approve" ? <path d="M5 .8 9.2 5 5 9.2.8 5Z" fill="currentColor" /> : null}
      {kind === "decline" ? <path d="M2 2 8 8M8 2 2 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /> : null}
    </svg>
  );
}

const pct = (s: number) => `${(s / AXIS_MAX) * 100}%`;

export function RunStrip({ visible }: { visible: Set<string> }) {
  return (
    <div className="border-b border-[var(--line)] px-4 pb-3 pt-3.5 sm:px-5">
      <p className="label tnum mb-2.5">{LANES.length} runs · seconds from each run&rsquo;s first entry</p>
      <div role="img" aria-label={SUMMARY} className="run-strip">
        {LANES.map((l) => (
          <div key={l.run} className="rs-lane">
            <div className="rs-name">
              <span className="font-mono text-[12px] leading-[1.1] text-[var(--fg)]">{l.run}</span>
              <span className="font-mono text-[11px] leading-[1.1] text-[var(--mute)] tnum">{l.start}</span>
            </div>
            <div className="rs-track">
              {TICKS.map((t) => <span key={t} className="rs-tick" style={{ left: pct(t) }} />)}
              <span className="rs-base" style={{ width: pct(l.span) }} />
              {l.wait ? (
                <span className="rs-wait tnum" style={{ left: pct(l.wait.from), width: pct(l.wait.to - l.wait.from) }}>{l.wait.to - l.wait.from} s</span>
              ) : null}
              {l.marks.map((m) => (
                <Glyph key={m.id} kind={m.kind} className="rs-mark" style={{ left: pct(m.at), top: `calc(50% + ${m.dy}px)`, opacity: visible.has(m.id) ? 1 : 0.2 }} />
              ))}
            </div>
            <span className="rs-total font-mono text-[12px] text-[var(--mute)] tnum">{l.span} s</span>
          </div>
        ))}
        <div className="rs-lane rs-axis">
          <span />
          <div className="rs-track">
            {TICKS.map((t) => <span key={t} className="rs-tl tnum" style={{ left: pct(t) }}>{t} s</span>)}
          </div>
          <span />
        </div>
      </div>
      <ul className="m-0 mt-2.5 flex list-none flex-wrap items-center gap-x-5 gap-y-1.5 p-0 font-mono text-[12px] text-[var(--mute)]">
        {(["read", "write", "approve", "decline"] as const).map((k) => (
          <li key={k} className="inline-flex items-center gap-1.5"><Glyph kind={k} />{KIND_LABEL[k]}</li>
        ))}
        <li className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="rs-swatch" />Waiting for a person</li>
      </ul>
      <style>{`
        .run-strip { display: block; }
        .rs-lane { display: grid; grid-template-columns: 4.25rem minmax(0, 1fr) 2.75rem; align-items: center; height: 28px; border-top: 1px solid var(--line); }
        .rs-axis { height: 20px; border-top: 1px solid var(--line); }
        .rs-name { display: flex; flex-direction: column; gap: 1px; }
        .rs-total { text-align: right; }
        .rs-track { position: relative; height: 100%; margin-inline: 6px; }
        .rs-tick { position: absolute; top: 0; bottom: 0; width: 1px; margin-left: -.5px; background: var(--line); }
        .rs-base { position: absolute; left: 0; top: 50%; height: 1px; background: #7d818b; }
        .rs-wait { position: absolute; top: 4px; bottom: 4px; display: grid; place-items: center; background: #1d170e; border-block: 1px solid #a67a30; font-family: var(--font-mono); font-size: 11px; line-height: 1; color: var(--warm); }
        .rs-mark { position: absolute; transform: translate(-50%, -50%); transition: opacity 120ms var(--ease-out); }
        .rs-tl { position: absolute; top: 4px; transform: translateX(-50%); font-family: var(--font-mono); font-size: 11px; line-height: 1; color: var(--mute); white-space: nowrap; }
        .rs-swatch { width: 14px; height: 9px; background: #1d170e; border-block: 1px solid #a67a30; }
        @media (max-width: 479px) { .rs-lane { grid-template-columns: 4.25rem minmax(0, 1fr); } .rs-total { display: none; } .rs-lane > :last-child { display: none; } }
        @media (prefers-reduced-motion: reduce) { .rs-mark { transition: none; } }
      `}</style>
    </div>
  );
}
