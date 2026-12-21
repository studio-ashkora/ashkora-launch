"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import { TASKS, type TaskId } from "@/lib/run-data";
import { buildItems, deriveView } from "@/lib/run-engine";

/**
 * The player. State is only (task, cursor, declined, runKey). The single timer is scheduled from the cursor
 * and cleared whenever any of it changes, so Run again, a task switch or an approval mid-flight can never
 * leave a stale timer, a doubled audit row or a stuck gate. Under reduced motion the run opens finished
 * (approval settled) and Run again steps through by hand, one step per press, with no animation.
 */
export function useRun(initial: TaskId, inView: boolean) {
  const reduced = !!useReducedMotion();
  const [taskId, setTaskId] = useState<TaskId>(initial);
  const [cursor, setCursor] = useState(0);
  const [declined, setDeclined] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [manual, setManual] = useState(false);
  const [touched, setTouched] = useState(false);
  const task = TASKS[taskId];
  const items = useMemo(() => buildItems(task), [task]);
  const view = useMemo(() => deriveView(task, items, cursor, declined), [task, items, cursor, declined]);

  // Reduced motion opens on the finished state with the approval already settled.
  useEffect(() => {
    if (reduced && !touched) setCursor(items.length);
  }, [reduced, touched, items.length]);

  const restart = useCallback(
    (id: TaskId, stepThrough: boolean) => {
      setTouched(true);
      setTaskId(id);
      setDeclined(false);
      setRunKey((k) => k + 1);
      setManual(stepThrough);
      setCursor(0);
    },
    [],
  );

  const runAgain = useCallback(() => restart(taskId, reduced), [restart, taskId, reduced]);
  const chooseTask = useCallback(
    (id: TaskId) => {
      if (reduced) {
        setTouched(true);
        setTaskId(id);
        setDeclined(false);
        setRunKey((k) => k + 1);
        setManual(false);
        setCursor(buildItems(TASKS[id]).length);
      } else restart(id, false);
    },
    [restart, reduced],
  );

  const atGate = cursor > 0 && items[cursor - 1]?.k === "gate" && !declined;
  const ended = cursor >= items.length || declined;

  useEffect(() => {
    if (reduced || manual || ended || atGate || !inView) return;
    const id = window.setTimeout(() => setCursor((c) => Math.min(items.length, c + 1)), items[cursor]?.delay ?? 0);
    return () => window.clearTimeout(id);
  }, [cursor, items, reduced, manual, ended, atGate, inView, runKey]);

  const approve = useCallback(() => {
    setTouched(true);
    setCursor((c) => (items[c - 1]?.k === "gate" ? c + 1 : c));
  }, [items]);

  const decline = useCallback(() => {
    setTouched(true);
    if (items[cursor - 1]?.k === "gate") setDeclined(true);
  }, [items, cursor]);

  /** Manual stepping: apply items up to the end of the next step, or up to its approval gate. */
  const stepForward = useCallback(() => {
    setCursor((c) => {
      if (c >= items.length || items[c - 1]?.k === "gate") return c;
      let n = c + 1;
      while (n < items.length && items[n - 1].k !== "stepdone" && items[n - 1].k !== "gate") n += 1;
      if (n < items.length && items[n].k === "done") n += 1;
      return n;
    });
  }, [items]);

  return { reduced, manual, task, taskId, cursor, view, runKey, runAgain, chooseTask, approve, decline, stepForward, atGate, ended: ended || view.finished };
}
