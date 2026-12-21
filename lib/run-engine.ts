import { APPROVER, RUN_START, type Task } from "./run-data";

/**
 * A run is a flat list of items. The player only ever holds a cursor into that list, so a restart is
 * "set the cursor to 0": nothing else can leave a half-run behind, and rows can never be added twice.
 */
export type Item =
  | { k: "plan"; step: number; delay: number; t: number }
  | { k: "call"; step: number; call: number; delay: number; t: number }
  | { k: "result"; step: number; call: number; delay: number; t: number }
  | { k: "gate"; step: number; delay: number; t: number }
  | { k: "approve"; step: number; delay: number; t: number }
  | { k: "stepdone"; step: number; delay: number; t: number }
  | { k: "done"; delay: number; t: number };

export function buildItems(task: Task): Item[] {
  const items: Item[] = [];
  let t = 0;
  type Dist<T> = T extends unknown ? Omit<T, "t"> : never;
  const push = (i: Dist<Item>) => items.push({ ...i, t } as Item);
  task.steps.forEach((step, si) => {
    t += 0.4;
    push({ k: "plan", step: si, delay: si === 0 ? 520 : 240 });
    if (step.gate) {
      t += 0.3;
      push({ k: "gate", step: si, delay: 320 });
      t += task.readSeconds;
      push({ k: "approve", step: si, delay: 0 });
    }
    step.calls.forEach((c, ci) => {
      t += 0.1;
      push({ k: "call", step: si, call: ci, delay: 150 });
      t += c.ms / 1000;
      push({ k: "result", step: si, call: ci, delay: Math.min(760, Math.max(240, Math.round(c.ms * 0.55))) });
    });
    push({ k: "stepdone", step: si, delay: 110 });
  });
  t += 0.2;
  push({ k: "done", delay: 260 });
  return items;
}

export type CallView = { status: "running" | "done" };
export type StepView = { status: "pending" | "running" | "gate" | "done" | "held"; calls: CallView[]; approved: boolean };
export type AuditRow = { id: string; time: string; who: string; kind: "read" | "write" | "approve" | "decline"; what: string };

export function stamp(t: number): string {
  const s = Math.floor(RUN_START + t);
  const h = String(Math.floor(s / 3600) % 24).padStart(2, "0");
  const m = String(Math.floor(s / 60) % 60).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
}

export type RunView = {
  steps: StepView[];
  audit: AuditRow[];
  pendingGate: number | null;
  finished: boolean;
  declined: boolean;
  activeLabel: string;
};

export function deriveView(task: Task, items: Item[], cursor: number, declined: boolean): RunView {
  const steps: StepView[] = [];
  const audit: AuditRow[] = [];
  let pendingGate: number | null = null;
  let finished = false;
  let activeLabel = "Planning";
  for (let n = 0; n < cursor; n++) {
    const it = items[n];
    if (it.k === "plan") {
      steps[it.step] = { status: "running", calls: [], approved: false };
      activeLabel = `Step ${it.step + 1} of ${task.steps.length}: ${task.steps[it.step].title}`;
    } else if (it.k === "gate") {
      steps[it.step].status = "gate";
      pendingGate = it.step;
      activeLabel = `Needs approval: ${task.steps[it.step].gate!.title}`;
    } else if (it.k === "approve") {
      steps[it.step].status = "running";
      steps[it.step].approved = true;
      pendingGate = null;
      audit.push({ id: `a${n}`, time: stamp(it.t), who: APPROVER.handle, kind: "approve", what: `approved: ${task.steps[it.step].gate!.writes}` });
    } else if (it.k === "call") {
      steps[it.step].calls[it.call] = { status: "running" };
    } else if (it.k === "result") {
      steps[it.step].calls[it.call] = { status: "done" };
      const c = task.steps[it.step].calls[it.call];
      audit.push({ id: `a${n}`, time: stamp(it.t), who: "quillon", kind: c.mode, what: `${c.tool} ${c.result}` });
    } else if (it.k === "stepdone") {
      steps[it.step].status = "done";
    } else if (it.k === "done") {
      finished = true;
      activeLabel = task.closing;
    }
  }
  if (declined && pendingGate !== null) {
    steps[pendingGate].status = "held";
    audit.push({ id: "decline", time: stamp(items.find((i) => i.k === "gate" && i.step === pendingGate)!.t + 3.1), who: APPROVER.handle, kind: "decline", what: `declined: ${task.steps[pendingGate].gate!.writes}` });
    activeLabel = task.declined;
    pendingGate = null;
  }
  return { steps, audit, pendingGate, finished, declined, activeLabel };
}
