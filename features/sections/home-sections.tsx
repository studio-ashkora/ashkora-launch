import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "./section-head";
import { PlanEditor } from "@/features/plan/plan-editor";
import { PermissionsMatrix } from "@/features/act/permissions-matrix";
import { AuditLog } from "@/features/audit/audit-log";
import { ScenarioCards } from "@/features/sections/scenario-cards";
import { GA_DATE_LONG } from "@/components/site/links";

export function PlanSection() {
  return (
    <section id="plan" tabIndex={-1} aria-labelledby="plan-h" className="sect-bg section outline-none">
      <div className="wrap">
        <SectionHead id="plan-h" title="It writes the plan before it touches anything." body="A plan is a short list of steps and the tools each may use. Reorder it, require approval on any step, and the plan checks itself: a write that runs before the read it depends on is flagged." />
        <div className="mt-10"><PlanEditor /></div>
      </div>
    </section>
  );
}

export function ActSection() {
  return (
    <section id="act" tabIndex={-1} aria-labelledby="act-h" className="paper sect-bg section outline-none">
      <div className="wrap">
        <SectionHead id="act-h" title="It can only do what the policy says." body="Quillon starts read only. You grant write access one connected system at a time, and a write always asks first unless you decide otherwise. Switch a grant and the policy beside it changes." />
        <div className="mt-10"><PermissionsMatrix /></div>
      </div>
    </section>
  );
}

export function AuditSection() {
  return (
    <section id="audit" tabIndex={-1} aria-labelledby="audit-h" className="sect-bg section outline-none">
      <div className="wrap">
        <SectionHead id="audit-h" title="Every action, with a name and a time on it." body="Reads, writes, approvals and refusals are written to the log as they happen, by whom, and cannot be edited afterwards. Search it, filter it, export the part you need." />
        <div className="mt-10"><AuditLog /></div>
      </div>
    </section>
  );
}

export function ScenariosSection() {
  return (
    <section id="scenarios" tabIndex={-1} aria-labelledby="scen-h" className="paper sect-bg section outline-none">
      <div className="wrap">
        <SectionHead id="scen-h" title="Built for the work that matters." body="Three jobs most operations teams carry every week. Each has its own plan, its own tools and its own place where a person has the last word." />
        <div className="mt-10"><ScenarioCards /></div>
      </div>
    </section>
  );
}

export function LaunchStrip() {
  return (
    <section id="launch" aria-labelledby="launch-h" className="sect-bg border-t border-[var(--line)] bg-[var(--ink)] py-16 sm:py-24">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <h2 id="launch-h" className="display h-lg">Quillon 1.0 is generally available on {GA_DATE_LONG}.</h2>
          <p className="lede mt-5">Early access is open now. Workspaces are created read only, so you can connect your systems and watch plans before anything is allowed to write.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/request-access" className="btn btn-primary">Request access <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/changelog" className="btn btn-ghost">Read the launch notes</Link>
          </div>
        </div>
        <div>
          <p className="label mb-3">What ships in 1.0</p>
          <ul className="m-0 list-none p-0">
            {[
              ["Plans", "Editable plans with checks, saved as code you can review."],
              ["Policy", "Per-system read and write grants, with ask-first on by default."],
              ["Approvals", "An inbox with keyboard triage, and approvers by role."],
              ["Audit log", "Every action with actor and time, searchable and exportable."],
              ["SDK", "A TypeScript SDK to start runs and listen for approvals."],
              ["Single sign-on", "Sign in with your own identity provider on the Enterprise plan."],
            ].map(([k, v]) => (
              <li key={k} className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-x-4 border-t border-[var(--line)] py-3 text-[0.9375rem] sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)]">
                <span className="font-mono text-[12.5px] uppercase tracking-[0.06em] text-[var(--signal)]">{k}</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
