"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import type { PortfolioFormState } from "./actions";
import { portfolioCategories, type PortfolioItem } from "@/lib/portfolio-types";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { AField, FormMessage, SaveButton, Toggle } from "@/components/admin/ui";

export function PortfolioForm({
  action,
  item,
  submitLabel,
  cities = [],
}: {
  action: (state: PortfolioFormState, formData: FormData) => Promise<PortfolioFormState>;
  item?: PortfolioItem;
  submitLabel: string;
  cities?: string[];
}) {
  const [state, formAction] = useFormState(action, {});
  return (
    <form action={formAction} className="grid gap-6 xl:grid-cols-3">
      <section className="space-y-4 rounded-2xl border border-ice-200 bg-white p-6 xl:col-span-2">
        <AField label="Título *">
          <input name="title" required maxLength={120} defaultValue={item?.title} className="form-input" placeholder="Ex.: Instalação de split 12.000 BTUs em apartamento" />
        </AField>
        <div className="grid gap-4 sm:grid-cols-3">
          <AField label="Categoria">
            <select name="category" defaultValue={item?.category ?? ""} className="form-input">
              <option value="">Sem categoria</option>
              {portfolioCategories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </AField>
          <AField label="Cidade">
            <input name="city" list="pf-cidades" maxLength={60} defaultValue={item?.city} className="form-input" placeholder="Ex.: Alfenas" />
            <datalist id="pf-cidades">{cities.map((c) => <option key={c} value={c} />)}</datalist>
          </AField>
          <AField label="Data do serviço">
            <input name="service_date" type="date" defaultValue={item?.service_date ?? ""} className="form-input" />
          </AField>
        </div>
        <AField label="Descrição">
          <textarea name="description" maxLength={1500} defaultValue={item?.description ?? ""} className="form-input min-h-[120px]" placeholder="O que foi feito, tipo de ambiente…" />
        </AField>
        <ImageUploader initial={item?.images} label="Fotos *" hint="A primeira foto é a capa. Use as setas para reordenar." required />
      </section>
      <div className="space-y-6">
        <section className="space-y-4 rounded-2xl border border-ice-200 bg-white p-6">
          <h2 className="font-bold text-mac-navy-800">Publicação</h2>
          <Toggle name="active" defaultChecked={item?.active ?? true} label="Publicado no site" />
          <AField label="Ordem de exibição" hint="Números menores aparecem primeiro.">
            <input name="order" type="number" defaultValue={item?.order ?? 0} className="form-input" />
          </AField>
        </section>
        <div className="flex flex-wrap items-center gap-3">
          <SaveButton label={submitLabel} />
          <Link href="/admin/portfolio" className="text-sm font-semibold text-slate-500 hover:text-mac-navy-800">Cancelar</Link>
        </div>
        <FormMessage state={state} />
      </div>
    </form>
  );
}
