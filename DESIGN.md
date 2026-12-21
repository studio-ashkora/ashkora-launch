---
name: Quillon
description: The launch site for Quillon, an enterprise AI product that plans operational work, does it in the customer's own tools and stops for approval, shown through a live agent run in the first viewport on a near-black technical ground.
colors:
  ink: "#0a0b0d"
  window: "#0d0f13"
  surface: "#12141a"
  surface-high: "#1a1d25"
  line: "#262a33"
  line-strong: "#343946"
  fg: "#f2f1ec"
  mute: "#a3a6ae"
  signal: "#c8f34b"
  signal-hover: "#d9ff6a"
  signal-wash: "#151a0c"
  ice: "#9fe8ff"
  warm: "#ffb454"
  warm-hover: "#ffc378"
  warm-wash: "#1d170e"
  warm-line: "#7a5726"
  paper: "#f2f1ec"
  paper-surface: "#fbfbf8"
  paper-surface-high: "#e6e5dc"
  paper-line: "#cdccc2"
  paper-mute: "#4a4d55"
  paper-signal: "#35560a"
  paper-ice: "#0b5a73"
  paper-warm: "#8a4a00"
typography:
  display-xl:
    fontFamily: "Funnel Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 5.25rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  display-lg:
    fontFamily: "Funnel Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  display-md:
    fontFamily: "Funnel Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Funnel Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Funnel Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Funnel Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.08em"
  tool-line:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.55
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  key: "5px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  panel: "14px"
  window: "16px"
  pill: "999px"
spacing:
  gutter: "20px"
  gutter-wide: "40px"
  section: "clamp(64px, 9vw, 128px)"
  container: "1280px"
  tap: "44px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-hover}"
  button-primary-paper:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-warm:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-warm-hover:
    backgroundColor: "{colors.warm-hover}"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.panel}"
  run-window:
    backgroundColor: "{colors.window}"
    textColor: "{colors.fg}"
    rounded: "{rounded.window}"
  tool-call:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    typography: "{typography.tool-line}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  gate:
    backgroundColor: "{colors.warm-wash}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  keycap:
    backgroundColor: "{colors.surface-high}"
    textColor: "{colors.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.key}"
    height: "22px"
  paper-section:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
---

# Design System: Quillon

## Overview

**Creative North Star: "The Control Room, Recorded"**

Quillon's launch site is built around one claim, that an agent can do operational work and still be supervised, and it proves the claim in the first viewport rather than describing it. The page opens on a near-black technical ground with a headline, two actions and a live product window, The Run, where an agent works through a task one plan row at a time, makes tool calls with timings, stops at a warm needs-approval gate and writes every action into an audit trail. The rest of the page is the same product in other views: the plan editor, the permissions matrix, the approval inbox, the audit log.

The ground is near-black with three raised surface steps, off-white text and three signal colours that each carry one meaning: chartreuse for action and success, ice for information and reads, warm amber for anything that needs a person. One or two light paper sections per page break the dark and invert the same semantic tokens. Chrome is flat and hairline-ruled; the only depth is the product windows and dialogs, which sit on a dark shadow.

Type pairs Funnel Display (headlines, tight and large), Funnel Sans (copy and controls) and JetBrains Mono (labels, tool calls, code, numbers). There are no photographs; everything is drawn in code.

Rejected: customer names and logo walls, benchmark claims, certification badges, a "book a call" action (the only route in is Request access), kickers above headings, glass, and motion that fades text.

**Key Characteristics:**
- Near-black ground, off-white text, three semantic signal colours (chartreuse, ice, warm).
- A live, interruptible product run as the first-viewport proof.
- Mono for everything a machine says; sans for everything a person says.
- Hairline panels at 1px `#262a33`, radii 8 to 16px, no gradients in chrome.
- Crisp motion, 120 to 300 ms, transform only for text.

## Colors

Cool near-black with a warm off-white, and three signal hues whose meaning never changes between dark and paper sections.

### Primary
- **Signal** (#c8f34b): the primary action fill, success checks, the caret, tab indicator, focus ring on dark, the selection fill, and the approved count. Hover #d9ff6a. Never used for warnings.
- **Ice** (#9fe8ff): information. Read tool calls, policy keys in the config panes, links to reference material.
- **Warm** (#ffb454): anything that needs a person. The approval gate title and its action fill (hover #ffc378), write tool calls, the waiting count, the checks warning in the plan editor. Gate ground is #1d170e with a #7a5726 border.

### Neutral
- **Ink** (#0a0b0d): page ground and text on signal and warm fills.
- **Window** (#0d0f13): inside product windows, code panes and form fields.
- **Surface** (#12141a), **Surface High** (#1a1d25): panels and keycaps and selected rows; rules are **Line** #262a33 and **Line Strong** #343946 (dialogs, fields).
- **Off-white** (#f2f1ec): text on dark and the paper ground.
- **Mute** (#a3a6ae): secondary text, labels, argument strings in tool calls.
- **Signal Wash** (#151a0c): the run-complete banner and selected chips.

### Paper section tokens
The `.paper` class redefines the same names: ground #f2f1ec, surface #fbfbf8, surface-high #e6e5dc, line #cdccc2, text #0a0b0d, mute #4a4d55, signal #35560a, ice #0b5a73, warm #8a4a00. The primary button becomes ink with paper text, and the focus ring becomes ink.

### Computed contrast (WCAG, from the shipped values)
Dark text:
- Off-white on ink 17.41, on surface 16.28, on surface-high 14.90, on window 16.96, on gate 15.72, on signal wash 15.67.
- Mute on ink 8.08, on surface 7.56, on surface-high 6.92, on window 7.88, on gate 7.30.
- Signal on ink 15.36, on surface 14.36, on signal wash 13.82. Ice on ink 14.50, on surface 13.55, on window 14.12. Warm on ink 11.17, on surface 10.44, on gate 10.08.
- Input hint text #7d818b on window 4.92.

Actions:
- Ink on signal 15.36, on signal hover 17.31. Ink on warm 11.17, on warm hover 12.50. Off-white ghost label on ink 17.41. Focus ring signal on ink 15.36.

Paper text:
- Ink on paper 17.41. Paper mute on paper 7.48, on paper surface 8.16, on paper surface-high 6.69. Paper signal on paper 7.47, on paper surface 8.15. Paper ice on paper 6.82. Paper warm on paper 6.07, on paper surface-high 5.43. Paper button text on ink 17.41, on hover #26282e 13.03.

Non-text boundaries: ghost border #3a3f4b on ink is 1.87, line #262a33 on ink is 1.37 and field border #343946 on window is 1.66. They are decorative hairlines; every control also carries a text label and a 44px target, and the field focus state switches the border to signal (15.36). Paper ghost border #8d8c84 on paper is 2.99.

### Named Rules
**The Meaning Rule.** Chartreuse means act or succeeded, ice means information or read, warm means a person must decide or a write is happening. A colour never changes job to fill space.

**The Paper Rule.** A paper section redefines the tokens, it does not hand-pick new colours. The bright signal values are never used as text on paper; the dark paper variants are.

## Typography

**Display Font:** Funnel Display (variable, next/font, fallback ui-sans-serif, system-ui).
**Text Font:** Funnel Sans (variable, same fallback chain).
**Mono Font:** JetBrains Mono (variable, fallback ui-monospace, SFMono-Regular, Menlo).

### Hierarchy
- **Display XL** (500, clamp 2.6rem to 5.25rem, 1.0, -0.035em, max 15ch): the home headline only.
- **Display LG** (500, clamp 2rem to 3.75rem, 1.02, -0.03em, max 18ch): section headings, paired with a lede in a two-column head.
- **Display MD** (500, clamp 1.5rem to 2rem, 1.1, -0.02em): card and sub-section headings. Product-window titles run 1.0625rem to 1.375rem at -0.01em to -0.02em.
- **Lede** (Funnel Sans 400, clamp 1.0625rem to 1.25rem, 1.5, mute, max 56ch).
- **Body** (400, 1rem, 1.55; reading copy max 68ch). Controls and list rows use 0.9375rem; secondary notes 0.8125rem to 0.875rem.
- **UI label** (600, 0.9375rem): buttons.
- **Label** (JetBrains Mono, 12px, 0.08em, uppercase, mute): the plan counter, panel captions and group headings. It is a functional caption inside product surfaces, never a kicker above a section heading.
- **Tool line** (mono 12.5px, 1.55): tool name (ice for reads, warm for writes), arguments in mute, timing in tabular numerals.
- **Code** (mono 13.5px, 1.7): docs blocks.

Numbers that change use `tabular-nums`. Headings use `text-wrap: balance`, paragraphs `pretty`.

## Layout

One 1280px container with a 20px gutter (40px from 900px up, safe-area aware). Sections pad `clamp(64px, 9vw, 128px)`. The hero is a two-column head (1.35fr headline, 1fr lede and actions) from 1024px, then the run window full width below. The run window splits 1.55fr plan and 1fr audit trail at 1024px; below that it stacks. Plan pane height is `clamp(360px, 54dvh, 480px)`, and `clamp(400px, 100dvh - 330px, 540px)` from 1024px, so the gate's Approve button sits inside a 1440x900 first viewport (top 817, bottom 861 measured). The plan editor, matrix and inbox are two-column panels (1.15/1, 1.3/1, 0.9/1.1) that stack on small screens. Scroll padding top is 88px for anchors under the sticky nav.

## Elevation & Depth

Flat by default: depth is tonal (ink, window, surface, surface-high) plus 1px hairlines.

**Shadow Vocabulary.**
- `0 30px 80px -30px rgba(0,0,0,0.9)`: the run window only.
- `0 30px 80px -20px rgba(0,0,0,0.9)`: the export dialog.
- `0 24px 60px -12px rgba(0,0,0,0.7)`: the command menu.
- `0 0 0 4px rgba(255,180,84,0.18)` pulsing from 0: the live gate ring, 1.8s.

Backdrops are `rgba(5,6,8,0.72)` (dialogs) and 0.7 (command menu). No glass or blur.

**The Floating Rule.** Only things that float above the page (the run window, dialogs, the command menu, toasts) carry a shadow; panels in the flow do not.

## Shapes

Radii: 5px keycaps, 8px tool-call rows and menu items, 10px buttons, fields, chips and the gate, 12px code blocks and toasts, 14px panels and menus, 16px the run window and dialogs, 999px switches and dots. Borders are always 1px. Switch tracks are 40x24 in a 56x44 hit area.

## Components

### Buttons
Primary is signal fill with ink text, 44px tall, 10px radius, 600 at 0.9375rem; on paper it is ink with paper text. Ghost is a 1px #3a3f4b border (paper #8d8c84) with off-white text; on fine pointers the border goes to off-white. Warm is the approval action and appears only at a gate. Press scales to 0.97 over 120ms. Disabled drops to 0.45 opacity with a not-allowed cursor. Focus: 2px signal outline, 3px offset (ink on paper).

### The Run (signature)
A product window (`window` ground, 16px radius, #2c313c border) in the first viewport of `/`, anchor `#run`. A tab row chooses one of three tasks (invoices, support triage, contract review) and holds a status label, Next step (only in manual or reduced-motion mode) and Run again. The left pane has the request line typed at 70 characters per second, then "Plan, N steps" and the plan. A plan row is rendered only once its step has started, never as a pending row, so nothing below it can move. The live step shows its tool calls in a block that grows at its own bottom edge; each call lists the tool (ice read, warm write), arguments, a spinner and then its timing in ms with the result on a second line under a signal arrow. A finished step collapses to its title and total time and can be reopened by pressing it, which animates height with a 0.28s spring.

The gate is a warm-washed card under its step: a title, the detail, the exact writes in mono, an Approve action with an Enter keycap and a Decline. It holds indefinitely until Enter (when nothing else has focus and the window is on screen) or a click; focus moves to Approve if the visitor was working inside the window. Approval writes a row to the audit trail and the step continues. Decline holds the step, writes a declined row and shows a Stopped banner. The right pane is the audit trail: rows (time, actor, kind, text) are added one at a time with a 0.26s spring and never duplicated.

Run again restarts by setting a cursor to zero in a flat item list, so it can be pressed mid-run, repeatedly, without doubling rows. The run pauses when less than 15 percent of the window is visible. Under reduced motion the window opens on the finished run with approval settled, all rows present, and Next step walks the same sequence; no animation runs.

### Plan editor
A numbered list of steps, each with its tools (ice reads, warm writes), 44px up and down buttons for reordering, and an "ask first" switch per step. Beside it a `plan.yaml` pane updates as the plan is edited, and a live checks line reports either signal "every write has a read before it" or a warm warning. Warned steps take the gate colours.

### Permissions matrix
A table of connected systems against Read, Write and Ask switches (44px high, 56px wide hit areas, each with an `aria-label` naming system and permission). A `policy.yaml` pane reflects the state, for example `[read, write (ask first)]` or `none`, and each change is announced in a live region.

### Approval inbox
A list of waiting approvals (title, system and action, age) beside a detail pane showing the requester and what happens on approval. Counts for Waiting (warm), Approved (signal) and Rejected (mute). Keys: J or arrow down and K or arrow up move, A approves, R rejects, U undoes the last decision; modifier combinations are ignored and buttons keep their own Enter. The list scrolls itself, never the page. An empty state reads "Nothing is waiting on you." A live region announces each decision. The empty pane shows a Hairline `Lockers` figure (MIT, `@lucasmarkes/hairline` 0.5.1), decorative and themed from this app's surface and signal tokens.

### Audit log and export
A searchable, filterable table (search field, kind toggle chips with icons, a count such as 1 of 30). Export opens a dialog (16px radius, 460px max) with CSV or JSON as a radio pair, restores focus to Export on Escape, and downloads the filtered rows.

### Command menu
Opened with Cmd or Ctrl K or from the nav search button. cmdk dialog 620px wide, 56px input, groups with mono headings, 44px items. It navigates, starts one of the three tasks in the run window, and copies the install command with a toast. Escape returns focus to its trigger.

### Docs
Quickstart, SDK examples, permissions, approvals and audit log, with a scroll-tracking contents list (`aria-current`). Code is highlighted on the server with shiki (`github-dark-default`) inside a window-ground figure with a mono caption and a copy button; copying raises a Sonner toast (#1a1d25, 1px #343946, 12px radius, bottom right). shiki never reaches the client bundle.

### Request access
A single form, work email only: a free-mail address is rejected inline with a specific message. An empty submit shows a count of problems ("6 things need fixing") and focuses the email field. Inputs are keyed so typing never remounts them. The confirmation shows a reference, a three-step timeline and takes focus on its status region.

### Hero shader field
A dark flowing noise with a faint 56px grid that leans toward the pointer, drawn with ogl behind the hero, over a CSS fallback that is the finished hero by itself (grid, an ice radial and a faint signal radial on ink). The canvas fades in over 600ms once running. Rules: ogl is loaded dynamically after mount; device pixel ratio capped at 1.5, low-power preference; no antialiasing; paused when off-screen or the tab is hidden; drops to 30fps if a 90-frame window shows the machine cannot hold about 45fps; reduced motion draws one still frame; if WebGL fails there is no canvas and the fallback stays. The field is calmed behind the headline and fades to ink at the bottom edge, so headline contrast holds (18.57 headline and 8.17 lede measured at the worst 5 percent of pixels at 1440).

## Motion

Crisp and technical. Durations 120 to 300 ms: press and colour 120ms, switches 140 to 160ms, row rise 160ms, dialogs 180ms (backdrop 160ms), tab indicator 220ms, springs 0.26 to 0.28s with no bounce. Easing `cubic-bezier(0.23, 1, 0.32, 1)` for entrances and `cubic-bezier(0.77, 0, 0.175, 1)` for in-out. The `rise` keyframe is `translateY(5px)` to rest, with no opacity, so text is never in a faded state and keeps its true contrast on every frame. Only the caret blink, the live-gate ring, the spinner and the shader loop run continuously, and all stop under reduced motion. Height is animated only in response to a visitor press, never on the live run.

## Touch and focus

All interactive targets are at least 44px (verified on iPhone 15 and iPad viewports). Hover rules sit inside `(hover: hover) and (pointer: fine)`. Focus is 2px signal at 3px offset on dark, ink on paper; tabs and the inbox list use an inset ring. The skip link becomes a signal-filled button on focus. The plan pane is a focusable scroll region. Keyboard shortcuts never fire from inside a text field or with a modifier held.

## Do's and Don'ts

### Do:
- **Do** use signal #c8f34b for action and success, ice #9fe8ff for information and reads, warm #ffb454 for anything needing a person, and paper variants #35560a, #0b5a73, #8a4a00 on light sections.
- **Do** keep mute #a3a6ae (8.08 on ink) as the lowest-contrast text; input hint text is #7d818b (4.92 on window).
- **Do** render a plan row only once its step has started, and animate text with transform only.
- **Do** keep Run again interruptible and rows unique, and provide the finished-state equivalent under reduced motion.
- **Do** hold the approval gate until Enter or a click; give every key action a visible button.
- **Do** keep targets at 44px or more and hover inside `(hover: hover) and (pointer: fine)`.
- **Do** write only things the product does: plans, tool calls, approvals, audit.

### Don't:
- **Don't** name customers, show logo walls, quote benchmarks or display certification marks.
- **Don't** add a "book a call" action; the single route in is Request access.
- **Don't** accept free-mail addresses on the access form.
- **Don't** fade text in, or animate the height of the live run.
- **Don't** use bright signal colours as text on paper sections.
- **Don't** add kickers above headings, glass, gradients on chrome, or shadows on in-flow panels.
- **Don't** let the shader run off-screen, uncapped, or without its CSS fallback.
