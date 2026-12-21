"use client";

import { create } from "zustand";

export type AccessForm = { email: string; name: string; company: string; role: string; intent: string; size: string };
export type AccessErrors = Partial<Record<keyof AccessForm, string>>;

export const ROLES = ["Head of operations", "Engineering lead or CTO", "Finance or procurement", "Support or customer operations", "Legal or compliance", "Something else"];
export const INTENTS = ["Reconcile invoices", "Triage a support queue", "Review contracts against policy", "Something else"];
export const SIZES = ["Under 50 people", "50 to 249", "250 to 999", "1,000 or more"];

const FREE = new Set(["gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "hotmail.co.uk", "live.com", "yahoo.com", "yahoo.co.uk", "icloud.com", "me.com", "aol.com", "proton.me", "protonmail.com", "gmx.com", "gmx.co.uk", "mail.com", "btinternet.com", "sky.com", "msn.com"]);

export function validate(f: AccessForm): AccessErrors {
  const e: AccessErrors = {};
  const email = f.email.trim().toLowerCase();
  if (!email) e.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "That doesn't look like an email address. Check it for a missing @ or dot.";
  else if (FREE.has(email.split("@")[1])) e.email = "Use your work email. Early access is for company accounts, so a free-mail address can't be matched to a workspace.";
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (f.company.trim().length < 2) e.company = "Enter your company's name.";
  if (!f.role) e.role = "Choose the role closest to yours.";
  if (!f.intent) e.intent = "Choose what you'd like to automate first.";
  if (!f.size) e.size = "Choose a team size.";
  return e;
}

export const FIELD_ORDER: (keyof AccessForm)[] = ["email", "name", "company", "role", "intent", "size"];

function reference(email: string): string {
  let h = 2166136261;
  for (const ch of email.trim().toLowerCase()) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 4; i++) {
    out += A[h % A.length];
    h = Math.floor(h / A.length) + (h & 0xff) * 977;
  }
  return `QX-${out}`;
}

type State = {
  form: AccessForm;
  errors: AccessErrors;
  touched: Partial<Record<keyof AccessForm, boolean>>;
  submitted: { ref: string; email: string; intent: string; name: string } | null;
  set: <K extends keyof AccessForm>(k: K, v: AccessForm[K]) => void;
  touch: (k: keyof AccessForm) => void;
  submit: () => keyof AccessForm | null;
  reset: () => void;
};

const empty: AccessForm = { email: "", name: "", company: "", role: "", intent: "", size: "" };

export const useAccess = create<State>((set, get) => ({
  form: empty,
  errors: {},
  touched: {},
  submitted: null,
  set: (k, v) =>
    set((s) => {
      const form = { ...s.form, [k]: v };
      const all = validate(form);
      const errors = { ...s.errors };
      if (s.touched[k] || s.errors[k]) errors[k] = all[k];
      return { form, errors };
    }),
  touch: (k) => set((s) => ({ touched: { ...s.touched, [k]: true }, errors: { ...s.errors, [k]: validate(s.form)[k] } })),
  submit: () => {
    const { form } = get();
    const errors = validate(form);
    const first = FIELD_ORDER.find((k) => errors[k]) ?? null;
    if (first) {
      set({ errors, touched: Object.fromEntries(FIELD_ORDER.map((k) => [k, true])) });
      return first;
    }
    set({ errors: {}, submitted: { ref: reference(form.email), email: form.email.trim(), intent: form.intent, name: form.name.trim().split(/\s+/)[0] } });
    return null;
  },
  reset: () => set({ form: empty, errors: {}, touched: {}, submitted: null }),
}));
