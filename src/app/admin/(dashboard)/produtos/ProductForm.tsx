"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import type { ProductFormState } from "./actions";
import type { Product } from "@/lib/product-types";
import type { Category } from "@/lib/categories";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { AField, FormMessage, SaveButton, Toggle } from "@/components/admin/ui";

export function ProductForm({
  action,
  product,
  categories,
  submitLabel,
}: {
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  product?: Product;
  categories: Category[];
  submitLabel: string;
}) {
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="grid gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <section className="rounded-2xl border border-ice-200 bg-white p-6">
          <h2 className="font-bold text-mac-navy-800">Informações</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <AField label="Nome do produto *" className="sm:col-span-2">
              <input name="name" required maxLength={120} defaultValue={product?.name} className="form-input" placeholder="Ex.: Ar-condicionado Split Inverter 12.000 BTUs" />
            </AField>
            <AField label="Marca">
              <input name="brand" maxLength={60} defaultValue={product?.brand} className="form-input" placeholder="Ex.: Samsung" />
            </AField>
            <AField label="Modelo">
              <input name="model" maxLength={80} defaultValue={product?.model} className="form-input" placeholder="Ex.: AR12CVHZAWKNAZ" />
            </AField>
            <AField label="Categoria *" hint="Gerencie em Categorias.">
              <select name="category" required defaultValue={product?.category ?? ""} className="form-input">
                <option value="" disabled>Selecione</option>
                {product && !categories.some((c) => c.name === product.category) && product.category && <option value={product.category}>{product.category}</option>}
                {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </AField>
            <AField label="Disponibilidade">
              <select name="availability" defaultValue={product?.availability ?? "disponivel"} className="form-input">
                <option value="disponivel">Disponível</option>
                <option value="sob-encomenda">Sob encomenda</option>
                <option value="indisponivel">Indisponível no momento</option>
              </select>
            </AField>
            <AField label="Descrição" className="sm:col-span-2">
              <textarea name="description" maxLength={3000} defaultValue={product?.description} className="form-input min-h-[140px]" placeholder="Principais características, diferenciais, o que acompanha…" />
            </AField>
          </div>
        </section>

        <section className="rounded-2xl border border-ice-200 bg-white p-6">
          <h2 className="font-bold text-mac-navy-800">Especificações técnicas</h2>
          <p className="mt-1 text-sm text-slate-500">Deixe em branco o que não se aplica (ex.: insumos).</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <AField label="Capacidade (BTUs)">
              <select name="btus" defaultValue={product?.btus ?? ""} className="form-input">
                <option value="">—</option>
                {[7000, 9000, 12000, 18000, 22000, 24000, 30000, 36000, 48000, 60000].map((b) => <option key={b} value={b}>{b.toLocaleString("pt-BR")}</option>)}
              </select>
            </AField>
            <AField label="Tecnologia">
              <select name="technology" defaultValue={product?.technology ?? ""} className="form-input">
                <option value="">—</option>
                <option value="inverter">Inverter</option>
                <option value="convencional">Convencional</option>
              </select>
            </AField>
            <AField label="Ciclo">
              <select name="cycle" defaultValue={product?.cycle ?? ""} className="form-input">
                <option value="">—</option>
                <option value="frio">Só frio</option>
                <option value="quente-frio">Quente/frio</option>
              </select>
            </AField>
            <AField label="Tensão">
              <select name="voltage" defaultValue={product?.voltage ?? ""} className="form-input">
                <option value="">—</option>
                <option>127V</option>
                <option>220V</option>
                <option>Bivolt</option>
              </select>
            </AField>
            <AField label="Classificação energética">
              <select name="energy_class" defaultValue={product?.energy_class ?? ""} className="form-input">
                <option value="">—</option>
                {["A", "B", "C", "D", "E"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </AField>
            <AField label="Preço (R$)" hint="Vazio = “Consulte o valor”.">
              <input name="price" inputMode="decimal" defaultValue={product?.price != null ? String(product.price).replace(".", ",") : ""} className="form-input" placeholder="Ex.: 2899,90" />
            </AField>
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-ice-200 bg-white p-6">
          <ImageUploader initial={product?.images} label="Fotos *" hint="A primeira é a capa. As fotos são convertidas para WebP automaticamente." required />
        </section>
        <section className="space-y-4 rounded-2xl border border-ice-200 bg-white p-6">
          <h2 className="font-bold text-mac-navy-800">Publicação</h2>
          <Toggle name="active" defaultChecked={product?.active ?? true} label="Ativo" hint="Inativo some do site, mas continua salvo." />
          <Toggle name="featured" defaultChecked={product?.featured ?? false} label="Destaque na página inicial" />
          <AField label="Ordem de exibição" hint="Números menores aparecem primeiro.">
            <input name="order" type="number" defaultValue={product?.order ?? 0} className="form-input" />
          </AField>
        </section>
        <div className="flex flex-wrap items-center gap-3">
          <SaveButton label={submitLabel} />
          <Link href="/admin/produtos" className="text-sm font-semibold text-slate-500 hover:text-mac-navy-800">Cancelar</Link>
        </div>
        <FormMessage state={state} />
      </div>
    </form>
  );
}
