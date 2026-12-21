"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Field } from "@base-ui/react/field";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { useAccess, FIELD_ORDER, ROLES, INTENTS, SIZES, type AccessForm } from "@/lib/access-store";

const inputCls = "h-12 w-full rounded-[10px] border bg-[var(--s1)] px-3.5 text-[16px] text-[var(--fg)] outline-none transition-colors duration-150 placeholder:text-[#7d818b] focus:border-[var(--signal)]";

export function AccessFormView() {
  const { form, errors, touched, submitted, set, touch, submit, reset } = useAccess();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) doneRef.current?.focus();
  }, [submitted]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const first = submit();
    if (first) {
      requestAnimationFrame(() => {
        const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
        el?.focus();
      });
    }
  };

  if (submitted) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="panel rise p-6 outline-none sm:p-8">
        <span className="grid size-10 place-items-center rounded-full bg-[var(--signal-fill)] text-[var(--ink)]"><Check size={20} strokeWidth={2.6} aria-hidden="true" /></span>
        <h2 className="h-md mt-5">You're on the list, {submitted.name}.</h2>
        <p className="mt-2 text-[var(--mute)]">Keep this reference. It identifies your request if you write to us.</p>
        <p className="mt-4 inline-block rounded-[10px] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-mono text-[1.5rem] tracking-[0.06em] text-[var(--signal)] tnum" aria-label={`Your reference is ${submitted.ref.split("").join(" ")}`}>
          {submitted.ref}
        </p>
        <h3 className="label mt-8 mb-3">What happens next</h3>
        <ol className="m-0 grid list-none gap-3 p-0">
          {[
            ["Today", `A confirmation goes to ${submitted.email} with this reference.`],
            ["Within three working days", "Someone on the product team replies to agree a first workflow. You told us: " + submitted.intent.toLowerCase() + "."],
            ["Before Tue 2 Feb 2027", "Your workspace is created read-only, so you can connect systems and watch plans before anything is allowed to write."],
          ].map(([k, v]) => (
            <li key={k} className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-x-4 border-t border-[var(--line)] pt-3 text-[0.9375rem]">
              <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--mute)]">{k}</span>
              <span>{v}</span>
            </li>
          ))}
        </ol>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/docs" className="btn btn-primary">Read the docs <ArrowRight size={16} aria-hidden="true" /></Link>
          <button type="button" onClick={reset} className="btn btn-ghost">Send another request</button>
        </div>
      </div>
    );
  }

  const count = FIELD_ORDER.filter((k) => errors[k]).length;
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="panel grid gap-5 p-5 sm:p-7" aria-label="Request early access">
      {count > 0 ? (
        <p role="alert" className="rounded-[10px] border border-[#7a5726] bg-[#1d170e] px-3.5 py-2.5 text-[0.9375rem] text-[var(--warm)]">
          {count === 1 ? "One thing needs fixing before we can send this." : `${count} things need fixing before we can send this.`}
        </p>
      ) : null}
      {textField({ name: "email", label: "Work email", type: "email", autoComplete: "email", placeholder: "you@company.com", hint: "Use the address on your company domain." })}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
        {textField({ name: "name", label: "Name", autoComplete: "name", placeholder: "Full name" })}
        {textField({ name: "company", label: "Company", autoComplete: "organization", placeholder: "Company name" })}
      </div>
      {selectField({ name: "role", label: "Your role", options: ROLES })}
      {selectField({ name: "intent", label: "What do you want to automate first?", options: INTENTS })}
      {selectField({ name: "size", label: "Team size", options: SIZES })}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" className="btn btn-primary">Request access <ArrowRight size={16} aria-hidden="true" /></button>
        <p className="text-[0.8125rem] text-[var(--mute)]">We use these answers only to set up your workspace.</p>
      </div>
    </form>
  );

  function textField({ name, label, type = "text", autoComplete, placeholder, hint }: { name: keyof AccessForm; label: string; type?: string; autoComplete?: string; placeholder?: string; hint?: string }) {
    const err = errors[name];
    return (
      <Field.Root key={name} invalid={!!err} className="grid gap-1.5">
        <Field.Label className="text-[0.9375rem] font-semibold">{label}</Field.Label>
        <Field.Control
          data-field={name}
          type={type}
          value={form[name]}
          autoComplete={autoComplete}
          placeholder={placeholder}
          onChange={(e) => set(name, e.target.value)}
          onBlur={() => form[name] && touch(name)}
          aria-describedby={err ? `${name}-err` : hint ? `${name}-hint` : undefined}
          className={clsx(inputCls, err ? "border-[var(--warm)]" : "border-[#343946]")}
        />
        {err ? (
          <p id={`${name}-err`} className="text-[0.875rem] text-[var(--warm)]">{err}</p>
        ) : hint ? (
          <p id={`${name}-hint`} className="text-[0.8125rem] text-[var(--mute)]">{hint}</p>
        ) : null}
      </Field.Root>
    );
  }

  function selectField({ name, label, options }: { name: keyof AccessForm; label: string; options: string[] }) {
    const err = errors[name];
    const value = form[name];
    return (
      <Field.Root key={name} invalid={!!err} className="grid gap-1.5">
        <Field.Label className="text-[0.9375rem] font-semibold" nativeLabel={false} render={<div />}>{label}</Field.Label>
        <Select.Root value={value || null} onValueChange={(v) => set(name, (v as string) ?? "")} items={options.map((o) => ({ value: o, label: o }))}>
          <Select.Trigger
            data-field={name}
            aria-label={label}
            aria-describedby={err ? `${name}-err` : undefined}
            onBlur={() => touched[name] || (value && touch(name))}
            className={clsx(inputCls, "flex items-center justify-between gap-3 text-left", err ? "border-[var(--warm)]" : "border-[#343946]")}
          >
            <Select.Value placeholder="Choose one" className={value ? "" : "text-[#7d818b]"} />
            <Select.Icon><ChevronDown size={16} aria-hidden="true" className="text-[var(--mute)]" /></Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner sideOffset={6} className="z-[90]" alignItemWithTrigger={false}>
              <Select.Popup className="sel-popup min-w-[var(--anchor-width)] rounded-[12px] border border-[#343946] bg-[var(--s1)] p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] outline-none">
                {options.map((o) => (
                  <Select.Item key={o} value={o} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[8px] px-3 text-[16px] outline-none data-[highlighted]:bg-[var(--s2)]">
                    <Select.ItemIndicator className="w-4"><Check size={15} aria-hidden="true" className="text-[var(--signal)]" /></Select.ItemIndicator>
                    <Select.ItemText>{o}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        {err ? <p id={`${name}-err`} className="text-[0.875rem] text-[var(--warm)]">{err}</p> : null}
        <style>{`.sel-popup { transform-origin: var(--transform-origin); transition: opacity 140ms var(--ease-out), transform 140ms var(--ease-out); } .sel-popup[data-starting-style], .sel-popup[data-ending-style] { opacity: 0; transform: scale(0.97); } @media (prefers-reduced-motion: reduce) { .sel-popup { transition: opacity 100ms linear; } .sel-popup[data-starting-style], .sel-popup[data-ending-style] { transform: none; } }`}</style>
      </Field.Root>
    );
  }
}
