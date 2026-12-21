import type { Metadata } from "next";
import { AccessFormView } from "@/features/access/access-form";

export const metadata: Metadata = {
  title: "Request access",
  description: "Early access to Quillon is open to company accounts. Tell us the first piece of work you want done and we will set up a read-only workspace before 1.0 on 2 February 2027.",
};

export default function RequestAccessPage() {
  return (
    <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-10 !pt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:!pt-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <h1 className="display h-lg max-w-[14ch]">Start with one piece of work.</h1>
        <p className="lede mt-5">Tell us which job you would hand over first. We set up a workspace that can read your connected systems and plan, and cannot write to anything until you grant it.</p>
        <ul className="mt-8 grid list-none gap-3 p-0 text-[0.9375rem]">
          {["Read only until you grant write access, tool by tool.", "Every step that changes something stops for a named approver.", "Version 1.0 is generally available from 2 February 2027."].map((t) => (
            <li key={t} className="flex gap-3 border-t border-[var(--line)] pt-3"><span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[var(--signal-fill)]" />{t}</li>
          ))}
        </ul>
      </div>
      <AccessFormView />
    </div>
  );
}
