import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SCENARIOS } from "@/lib/scenarios";

/** Three scenarios as a ruled list, each led by the real plan it runs, not an icon. */
export function ScenarioCards() {
  return (
    <ul className="m-0 grid list-none grid-cols-[minmax(0,1fr)] gap-0 border-t border-[var(--fg)] p-0">
      {SCENARIOS.map((s) => (
        <li key={s.id} className="border-b border-[var(--line)]">
          <Link href={`/product#${s.id}`} className="scn group grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 py-7 no-underline lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] lg:items-start">
            <div>
              <h3 className="font-display text-[1.5rem] leading-tight tracking-[-0.02em]">{s.name}</h3>
              <p className="mt-2 max-w-[34ch] text-[var(--mute)]">{s.line}</p>
              <p className="label mt-3">{s.who}</p>
            </div>
            <div className="min-w-0 rounded-[10px] bg-[#0d0f13] p-3.5 font-mono text-[12px] leading-[1.7] text-[#f2f1ec]">
              {s.systems.map((x, i) => (
                <p key={x} className="flex gap-2"><span className="text-[#a3a6ae] tnum">{i + 1}</span><span className={i === s.systems.length - 1 ? "text-[#ffb454]" : "text-[#9fe8ff]"}>{x}</span></p>
              ))}
              <p className="mt-1 border-t border-[#262a33] pt-1.5 text-[#a3a6ae]">Asks first: {s.asks.split(".")[0].replace(/^Before /, "before ")}</p>
            </div>
            <span className="scn-arrow inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold">
              Read the scenario <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
      <style>{`@media (hover: hover) and (pointer: fine) { .scn:hover .scn-arrow svg { transform: translateX(4px); } } .scn-arrow svg { transition: transform 160ms var(--ease-out); } @media (prefers-reduced-motion: reduce) { .scn-arrow svg { transition: none; } }`}</style>
    </ul>
  );
}
