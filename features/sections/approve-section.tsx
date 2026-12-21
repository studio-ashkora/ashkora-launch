import { ApprovalInbox } from "@/features/approve/inbox";
import { SectionHead } from "./section-head";

export function ApproveSection() {
  return (
    <section id="approve" tabIndex={-1} aria-labelledby="approve-h" className="sect-bg section outline-none">
      <div className="wrap">
        <SectionHead
          id="approve-h"
          title="You decide at the steps that change something."
          body="Quillon reads and plans freely. Before it writes, sends or shares, it stops and puts the exact change in front of a named person. Triage a morning's approvals without leaving the keyboard."
        />
        <div className="mt-10"><ApprovalInbox /></div>
      </div>
    </section>
  );
}
