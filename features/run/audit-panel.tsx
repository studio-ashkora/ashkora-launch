"use client";

import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { Eye, PenLine, ShieldCheck, Ban } from "lucide-react";
import type { AuditRow } from "@/lib/run-engine";
import { RUN_DATE } from "@/lib/run-data";

const KIND = {
  read: { icon: Eye, label: "Read", tone: "text-[var(--ice)]" },
  write: { icon: PenLine, label: "Write", tone: "text-[var(--warm)]" },
  approve: { icon: ShieldCheck, label: "Approved", tone: "text-[var(--signal)]" },
  decline: { icon: Ban, label: "Declined", tone: "text-[var(--mute)]" },
} as const;

export function AuditPanel({ rows, runKey, reduced }: { rows: AuditRow[]; runKey: string; reduced: boolean }) {
  return (
    <aside aria-label="Audit trail" className="min-w-0 border-t border-[var(--line)] bg-[#0f1116] lg:border-t-0">
      <div className="flex items-center justify-between px-4 pb-2 pt-4 sm:px-5">
        <h3 className="label !font-mono !text-[12px] font-normal">Audit trail</h3>
        <span className="label tnum" aria-label={`${rows.length} entries`}>{rows.length} {rows.length === 1 ? "entry" : "entries"}</span>
      </div>
      <div className="audit-body scroll-y px-4 pb-4 sm:px-5" tabIndex={0} role="region" aria-label="Audit rows">
        {rows.length === 0 ? (
          <p className="py-6 text-[0.875rem] text-[var(--mute)]">Every action Quillon takes is written here as it happens: who, what and when.</p>
        ) : (
          <ol className="m-0 list-none p-0" key={runKey}>
            <AnimatePresence initial={false}>
              {rows.map((r) => {
                const K = KIND[r.kind];
                return (
                  <motion.li
                    key={r.id}
                    layout={reduced ? false : "position"}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", duration: 0.26, bounce: 0 }}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 border-t border-[var(--line)] py-2.5 first:border-t-0"
                  >
                    <K.icon size={15} aria-hidden="true" className={clsx("mt-[3px]", K.tone)} />
                    <div className="min-w-0">
                      <p className="font-mono text-[12px] leading-snug text-[var(--mute)] tnum">
                        <span className="text-[var(--fg)]">{r.time}</span> · {r.who} · <span className={K.tone}>{K.label}</span>
                      </p>
                      <p className="mt-0.5 break-words font-mono text-[12.5px] leading-snug text-[var(--fg)]">{r.what}</p>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        )}
      </div>
      <p className="label border-t border-[var(--line)] px-4 py-3 tnum sm:px-5">{RUN_DATE} · times in UK local</p>
      <style>{`.audit-body { height: clamp(170px, 26dvh, 240px); } @media (min-width: 1024px) { .audit-body { height: calc(clamp(400px, calc(100dvh - 330px), 540px) - 96px); } }`}</style>
    </aside>
  );
}
