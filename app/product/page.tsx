import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HowTabs } from "@/features/product/how-tabs";
import { SCENARIOS } from "@/lib/scenarios";
import { TASKS } from "@/lib/run-data";
import { ToolTime, ToolTimeStyles } from "@/features/product/tool-time";

export const metadata: Metadata = {
  title: "How it works",
  description: "Connect, plan, act, review: how Quillon does operational work in your own tools, and the three jobs it is built for.",
};

export default function ProductPage() {
  return (
    <>
      <ToolTimeStyles />
      <section className="wrap section !pb-12 !pt-10 lg:!pt-16" aria-labelledby="p-h">
        <h1 id="p-h" className="display h-lg max-w-[18ch]">Four steps, and a person at the one that counts.</h1>
        <p className="lede mt-5">Quillon connects to the systems your team already uses, plans the job, does it inside a policy you set, and waits for sign-off before it changes anything that matters.</p>
        <div className="mt-10"><HowTabs /></div>
      </section>
      {SCENARIOS.map((s, i) => {
        const task = TASKS[s.id];
        return (
          <section key={s.id} id={s.id} tabIndex={-1} aria-labelledby={`${s.id}-h`} className={`${i === 1 ? "paper " : ""}sect-bg section outline-none`}>
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <p className="label mb-3">{s.who}</p>
                <h2 id={`${s.id}-h`} className="display h-lg">{s.name}</h2>
                <p className="lede mt-4">{s.line}</p>
                <h3 className="label mt-8 mb-3">What it does</h3>
                <ul className="m-0 grid list-none gap-3 p-0">
                  {s.does.map((d) => <li key={d} className="flex gap-3 border-t border-[var(--line)] pt-3"><span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[var(--signal)]" />{d}</li>)}
                </ul>
                <h3 className="label mt-8 mb-3">Where it asks first</h3>
                <p className="max-w-[52ch]">{s.asks}</p>
                <Link href="/request-access" className="btn btn-primary mt-8">Request access <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
              <div className="min-w-0 self-start rounded-[14px] border border-[#262a33] bg-[#0d0f13] p-4 text-[#f2f1ec] sm:p-5">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#a3a6ae]">The plan · {task.steps.length} steps</p>
                <p className="mt-2 font-display text-[1.125rem] leading-snug">{task.prompt}</p>
                <ol className="m-0 mt-4 grid list-none gap-3 p-0">
                  {task.steps.map((st, si) => (
                    <li key={si} className="border-t border-[#262a33] pt-3">
                      <p className="flex gap-3 text-[0.9375rem] font-semibold"><span className="font-mono text-[12px] font-normal text-[#a3a6ae] tnum">{si + 1}</span>{st.title}</p>
                      {st.gate ? <p className="mt-2 rounded-[8px] border border-[#7a5726] bg-[#1d170e] px-3 py-2 text-[0.875rem] text-[#ffb454]">{st.gate.title}: {st.gate.writes}</p> : null}
                      <ul className="m-0 mt-2 grid list-none gap-1 p-0 pl-6 font-mono text-[12px]">
                        {st.calls.map((c) => (
                          <li key={c.tool} className="flex min-w-0 gap-2"><span className={c.mode === "write" ? "text-[#ffb454]" : "text-[#9fe8ff]"}>{c.tool}</span><span className="min-w-0 truncate text-[#a3a6ae]">→ {c.result}</span></li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
                <ToolTime task={task} />
                <Link href={`/#run`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-[#c8f34b] no-underline">See it working <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
