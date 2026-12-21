"use client";

import { create } from "zustand";

type UiState = {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  /** A task the command menu asked The Run to start. `nonce` changes on every request. */
  runRequest: { task: "invoices" | "support" | "contract"; nonce: number } | null;
  requestRun: (task: "invoices" | "support" | "contract") => void;
};

export const useUi = create<UiState>((set, get) => ({
  commandOpen: false,
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  runRequest: null,
  requestRun: (task) => set({ runRequest: { task, nonce: (get().runRequest?.nonce ?? 0) + 1 } }),
}));

export const INSTALL_COMMAND = "npm install @quillon/sdk";

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
