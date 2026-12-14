"use client";

import { useFormStatus } from "react-dom";
import { Check, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

export function SaveButton({ label = "Salvar alterações" }: { label?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-mac-sky-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-mac-sky-600 disabled:opacity-60"
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {label}
    </button>
  );
}

export function FormMessage({ state }: { state: { error?: string; success?: boolean } }) {
  if (state.error) return <p role="alert" className="text-sm font-medium text-red-600">{state.error}</p>;
  if (state.success)
    return (
      <p role="status" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
        <Check className="h-4 w-4" aria-hidden="true" /> Salvo com sucesso.
      </p>
    );
  return null;
}

export function AField({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={className ? `block ${className}` : "block"}>
      <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function Toggle({ name, defaultChecked, label, hint }: { name: string; defaultChecked?: boolean; label: string; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full bg-ice-200 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-mac-sky-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-mac-sky-300" />
      <span>
        <span className="block text-sm font-semibold text-mac-navy-800">{label}</span>
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
    </label>
  );
}
