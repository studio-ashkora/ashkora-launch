import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Faq } from "@/features/pricing/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Two plans. Team from £39 per seat per month, and Enterprise priced with you. A plain table of what differs, and answers to common questions.",
};

const ROWS: [string, string, string][] = [
  ["Seats", "Up to 50", "Unlimited"],
  ["Runs per month", "2,000 per workspace", "Set with you"],
  ["Approvals", "Ask-first on writes, one approver per step", "Approver roles, two-person approval, separation of duties"],
  ["Audit log retention", "90 days", "You choose, up to 7 years"],
  ["Audit log streaming", "no", "To your own store"],
  ["Single sign-on", "no", "Yes, with your identity provider"],
  ["Data region", "United Kingdom or European Union", "United Kingdom or European Union"],
  ["Private connectors", "no", "Yes"],
  ["Support", "Email, next working day", "Named contact, same working day"],
];

export default function PricingPage() {
  return (
    <>
      <section className="wrap section !pb-10 !pt-10 lg:!pt-16" aria-labelledby="pr-h">
        <h1 id="pr-h" className="display h-lg max-w-[16ch]">Two plans. The difference is control.</h1>
        <p className="lede mt-5">Both plans run the same product with the same permissions, approvals and audit log. Enterprise adds the controls larger organisations ask for.</p>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
          <div className="panel flex flex-col p-6 sm:p-8">
            <h2 className="h-md">Team</h2>
            <p className="mt-2 text-[var(--mute)]">For one operations team putting its first jobs on Quillon.</p>
            <p className="mt-6 font-display text-[2.75rem] leading-none tracking-[-0.03em] tnum">from £39</p>
            <p className="mt-1 text-[0.9375rem] text-[var(--mute)]">per seat per month, billed yearly</p>
            <Link href="/request-access" className="btn btn-primary mt-8 self-start">Request access <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="paper flex flex-col rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-6 text-[var(--fg)] sm:p-8">
            <h2 className="h-md">Enterprise</h2>
            <p className="mt-2 text-[var(--mute)]">For several teams, stricter approvals and longer retention.</p>
            <p className="mt-6 font-display text-[2.75rem] leading-none tracking-[-0.03em]">Talk to us</p>
            <p className="mt-1 text-[0.9375rem] text-[var(--mute)]">priced on seats, runs and retention</p>
            <Link href="/request-access" className="btn btn-primary mt-8 self-start">Request access <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="wrap pb-16" aria-labelledby="cmp-h">
        <h2 id="cmp-h" className="h-md mb-6">What differs</h2>
        <div className="overflow-x-auto rounded-[14px] border border-[var(--line)]" role="region" aria-label="Plan comparison" tabIndex={0}>
          <table className="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
            <thead>
              <tr className="bg-[var(--s1)]">
                <th scope="col" className="label w-[30%] px-4 py-3 font-normal sm:px-5">Feature</th>
                <th scope="col" className="label px-4 py-3 font-normal">Team</th>
                <th scope="col" className="label px-4 py-3 font-normal sm:pr-5">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([f, t, e]) => (
                <tr key={f} className="border-t border-[var(--line)] align-top">
                  <th scope="row" className="px-4 py-3.5 font-semibold sm:px-5">{f}</th>
                  <td className="px-4 py-3.5"><Cell v={t} /></td>
                  <td className="px-4 py-3.5 sm:pr-5"><Cell v={e} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="wrap pb-20" aria-labelledby="faq-h">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 id="faq-h" className="h-md">Questions</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}

function Cell({ v }: { v: string }) {
  if (v === "no") return <span className="inline-flex items-center gap-2 text-[var(--mute)]"><Minus size={15} aria-hidden="true" /> Not included</span>;
  if (v === "Yes") return <span className="inline-flex items-center gap-2"><Check size={15} aria-hidden="true" className="text-[var(--signal)]" /> Included</span>;
  return <span>{v}</span>;
}
