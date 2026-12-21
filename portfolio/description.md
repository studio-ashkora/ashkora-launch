# Quillon: a launch site for an enterprise AI agent

**One-line summary:** A launch site for an enterprise AI product, with a live agent run that stops for approval in the first screen.

**Tagline for thumbnails:** An AI agent that stops and asks before it writes

## Overview
Quillon is the launch site for an enterprise AI product. It plans operational work, carries it out in a company's own tools and stops for a person before any change is written. The first screen runs that live; the sections below show the same product.

## The design challenge
A launch page for an AI product usually describes supervision in paragraphs. Quillon had to show it in the first viewport: an agent that works through three tasks, stops at a gate and logs every action, with nothing moving while the run is live.

## The solution
**The Run** is a product window in the hero, with three tasks (supplier invoices, support triage and contract review), each with its own plan. A plan row appears only when its step starts, so nothing below it moves. A warm approval card holds the step until Approve or Decline, and approval writes a row to the audit trail.

## Key features
- **The Run**: three tasks, each with a plan, tool calls, a gate and a log
- **The plan editor**: reorderable steps with an ask-first switch on each
- **The permissions matrix**: read, write and ask-first grants per system, beside the policy
- **The approval inbox**: waiting approvals, each with what happens if you approve
- **The audit log**: searchable, filterable and exportable
- **Docs and the command menu**: highlighted code, and Ctrl K to navigate
- **Request access**: a work-email form with inline errors and a reference on confirmation

## Design details
- **Typography:** Funnel Display for headlines, Funnel Sans for copy, JetBrains Mono for labels, tool calls and code.
- **Colour:** near-black with off-white text. Chartreuse (#c8f34b) means action or success, ice (#9fe8ff) means information, and warm amber (#ffb454) means a person must decide.
- **Motion:** 120 to 300 milliseconds, with crisp easing. Reduced-motion visitors see the finished run.
- **Imagery:** none. Everything is drawn in code, including the hero shader.

## Built with
Next.js 16, React 19, Tailwind CSS 4, Motion, Base UI, cmdk, Sonner, Zustand, ogl, shiki and NumberFlow.

## What this project shows
- A product explained through its own working interface
- Live motion that can be interrupted, with a finished state for reduced motion
- Dense product design on one colour system
- Keyboard-first controls

## Quality checks run
- axe (WCAG 2.2 A and AA): 0 violations on every route at 390 px, on the final build
- Touch targets: none under 44 px on iPhone 15 or iPad, across seven routes
- Layout shift: 0.0 on three cold loads each at 1440 px and iPhone 15
- Keyboard: approval given with Enter, and the request form completed by keyboard
- Reduced motion: the run opens finished and no animation runs

## Images
Cover: `00-cover.jpg`, the run at its approval gate with the phone run beside it.

| File | What it shows |
|---|---|
| `00-cover.jpg` | The cover: the run at its approval gate, with the phone run beside it |
| `01-run-gate.jpg` | The Run in the first viewport: an agent has planned the work, made its tool calls and stopped at a needs-approval gate |
| `02-run-approved.jpg` | After Approve: the write goes ahead and the action is added to the audit trail beside the plan |
| `03-run-support.jpg` | Support triage: a different plan, different tools and a different gate, in the same window |
| `04-run-contract.jpg` | Contract review: the third task, stopped at its gate before anything is changed |
| `05-plan-editor.jpg` | The plan editor: steps with their tools, reordering, an ask-first switch and a plan.yaml that updates as you edit |
| `06-permissions.jpg` | The permissions matrix: read, write and ask-first grants per system, with the policy written out beside it |
| `07-approval-inbox.jpg` | The approval inbox: each waiting approval with the task it came from, what happens if you approve, and the A and R keys on the buttons |
| `08-audit-log.jpg` | The audit log: a strip draws every run's actions at their true times, above the searchable, filterable table with an export |
| `09-docs.jpg` | Docs: a run started from code, with a syntax-highlighted example and a copy button on the code block |
| `10-request-access.jpg` | Request access: a work-email form beside three statements: read only until write access is granted, a named approver for every change, and the general availability date |
| `11-command-menu.jpg` | The command menu on Ctrl K: go to a page, start one of the three tasks or copy the install command |
| `12-phone-run.jpg` | The Run on a phone: the same plan, tool calls and gate in a single column |

## Tags
web design, ai product, saas, product launch, landing page, interface design, dark ui, motion design, next.js, react, accessibility, code highlighting

## Suggested portal fields
- **Behance:** category Web Design; tools Next.js, React, Tailwind CSS, Motion, Base UI; cover `00-cover.jpg`
- **Upwork:** title "Quillon: a launch site for an enterprise AI agent"; skills web design, front-end development, UI/UX design, React, Next.js; project description: the Overview
- **Dribbble:** shot title "The Run"; first two files `01-run-gate.jpg` and `02-run-approved.jpg`
