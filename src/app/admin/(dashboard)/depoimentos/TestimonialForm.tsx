"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import type { TestimonialFormState } from "./actions";
import type { Testimonial } from "@/lib/testimonials";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center justify-center gap-2 rounded-full bg-mac-sky-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-mac-sky-600 disabled:opacity-60"
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {label}
    </button>
  );
}

export function TestimonialForm({
  action,
  testimonial,
  submitLabel,
}: {
  action: (
    state: TestimonialFormState,
    formData: FormData
  ) => Promise<TestimonialFormState>;
  testimonial?: Testimonial;
  submitLabel: string;
}) {
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-mac-navy-700">
          Nome do cliente
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={testimonial?.name}
          className="form-input"
          placeholder="Como aparece no Google"
        />
      </div>

      <div>
        <label htmlFor="rating" className="mb-1.5 block text-sm font-medium text-mac-navy-700">
          Avaliação
        </label>
        <select
          id="rating"
          name="rating"
          defaultValue={testimonial?.rating ?? 5}
          className="form-input"
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} estrela{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="comment" className="mb-1.5 block text-sm font-medium text-mac-navy-700">
          Comentário
        </label>
        <textarea
          id="comment"
          name="comment"
          required
          rows={4}
          defaultValue={testimonial?.comment}
          className="form-input"
          placeholder="Texto exato do comentário do cliente"
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-mac-navy-700">Origem</span>
          <select name="source" defaultValue={testimonial?.source ?? "manual"} className="form-input">
            <option value="manual">Depoimento recebido diretamente</option>
            <option value="google">Copiado do perfil no Google</option>
          </select>
        </label>
        <label className="flex items-center gap-2 pt-7 text-sm font-medium text-mac-navy-700">
          <input type="checkbox" name="active" defaultChecked={testimonial?.active !== false} className="h-4 w-4 accent-mac-sky-500" />
          Publicado no site
        </label>
      </div>
      <p className="text-xs text-slate-500">Cadastre apenas avaliações reais, com autorização do cliente ou já públicas no Google.</p>

      <SubmitButton label={submitLabel} />
    </form>
  );
}
