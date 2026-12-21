"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";

const QA = [
  ["What counts as a seat?", "A seat is a person who can start runs or approve them. People who only read the audit log or receive summaries do not need one."],
  ["Is there a limit on runs?", "Team includes 2,000 runs per workspace each month. A run is one task from plan to finish, however many tool calls it makes. Enterprise sets the limit with you."],
  ["Can we start before 2 February 2027?", "Yes. Early access is open now. Workspaces created in early access move to the plan you choose at 1.0 with their connections, policies and audit log intact."],
  ["Which systems can Quillon connect to?", "Anything with an API and a scoped credential: shared inboxes, ledgers, ticket queues, contract stores, chat. Connections are listed in the docs, and Enterprise can add private connectors."],
  ["Can Quillon write without asking?", "Only if you switch ask-first off for a connection, and that change is recorded in the audit log. Every write is still logged with the person it was done for."],
  ["Where is our data stored?", "In the region you choose when the workspace is created, the United Kingdom or the European Union. Run data is kept for 30 days unless you set a shorter period."],
  ["How do we pay?", "Team is billed monthly or yearly by card or invoice, in pounds. Enterprise is invoiced yearly."],
  ["What happens if we cancel?", "You can export the full audit log as CSV or JSON for 30 days after cancelling. Connections are revoked on the day you cancel."],
];

export function Faq() {
  return (
    <Accordion.Root className="border-t border-[var(--line)]">
      {QA.map(([q, a]) => (
        <Accordion.Item key={q} className="border-b border-[var(--line)]">
          <Accordion.Header className="m-0">
            <Accordion.Trigger className="faq-t group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-display text-[1.125rem] tracking-[-0.01em] sm:text-[1.25rem]">
              {q}
              <Plus size={18} aria-hidden="true" className="faq-i shrink-0 text-[var(--mute)]" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="faq-p overflow-hidden">
            <p className="max-w-[64ch] pb-5 text-[var(--mute)]">{a}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
      <style>{`
        .faq-p { height: var(--accordion-panel-height); transition: height 220ms var(--ease-out), opacity 220ms var(--ease-out); }
        .faq-p[data-starting-style], .faq-p[data-ending-style] { height: 0; opacity: 0; }
        .faq-i { transition: transform 200ms var(--ease-out); }
        .faq-t[data-panel-open] .faq-i { transform: rotate(45deg); }
        @media (hover: hover) and (pointer: fine) { .faq-t:hover .faq-i { color: var(--fg); } }
        @media (prefers-reduced-motion: reduce) { .faq-p, .faq-i { transition: none; } }
      `}</style>
    </Accordion.Root>
  );
}
