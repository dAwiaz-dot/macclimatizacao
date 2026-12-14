"use client";

import { useState } from "react";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { clsx } from "clsx";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type Option = { id: string; label: string; whatsappMessage: string };

export function QuickDiagnosisTool({ options, cities }: { options: Option[]; cities: string[] }) {
  const [selected, setSelected] = useState<Option | null>(null);
  const [form, setForm] = useState({ brand: "", model: "", btus: "", city: "", errorCode: "", details: "" });
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function pick(option: Option) {
    setSelected(option);
    trackEvent("quick_diagnosis_use", { option: option.id });
  }

  const lines = selected
    ? [
        selected.whatsappMessage,
        "",
        `Situação: ${selected.label}`,
        form.brand && `Marca: ${form.brand}`,
        form.model && `Modelo: ${form.model}`,
        form.btus && `Capacidade: ${form.btus}`,
        form.errorCode && `Código de erro: ${form.errorCode}`,
        form.city && `Cidade: ${form.city}`,
        form.details && `Detalhes: ${form.details}`,
      ].filter(Boolean)
    : [];

  if (!selected) {
    return (
      <div>
        <p className="mb-4 text-sm font-semibold text-mac-navy-800">O que está acontecendo?</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => pick(o)}
              className="flex min-h-[64px] items-center rounded-xl border border-ice-200 bg-white px-5 py-4 text-left font-semibold text-mac-navy-800 shadow-soft transition-colors hover:border-mac-sky-400 hover:text-mac-sky-600"
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="card p-6 sm:p-8 lg:col-span-7">
        <button type="button" onClick={() => setSelected(null)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Trocar opção
        </button>
        <p className="mt-4 text-xl font-extrabold text-mac-navy-800">{selected.label}</p>
        <p className="mt-1 text-sm text-slate-500">Os campos abaixo são opcionais, mas ajudam a equipe a se preparar.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">Marca</span>
            <input className="form-input" value={form.brand} onChange={(e) => set("brand", e.target.value)} placeholder="Ex.: Samsung, LG, Midea" maxLength={40} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">Modelo</span>
            <input className="form-input" value={form.model} onChange={(e) => set("model", e.target.value)} placeholder="Etiqueta da unidade interna" maxLength={60} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">Capacidade</span>
            <select className="form-input" value={form.btus} onChange={(e) => set("btus", e.target.value)}>
              <option value="">Não sei</option>
              {["9.000 BTUs", "12.000 BTUs", "18.000 BTUs", "24.000 BTUs", "30.000 BTUs ou mais"].map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">Cidade</span>
            <input className="form-input" list="diag-cidades" value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Ex.: Alfenas" maxLength={60} />
            <datalist id="diag-cidades">{cities.map((c) => <option key={c} value={c} />)}</datalist>
          </label>
          {selected.id === "codigo-erro" && (
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">Código que aparece no visor</span>
              <input className="form-input" value={form.errorCode} onChange={(e) => set("errorCode", e.target.value)} placeholder="Ex.: E1, CH05" maxLength={20} />
            </label>
          )}
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">Descreva o que percebeu</span>
            <textarea className="form-input min-h-[110px]" value={form.details} onChange={(e) => set("details", e.target.value)} placeholder="Desde quando acontece, em que situação…" maxLength={800} />
          </label>
        </div>
      </div>

      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
          <p className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Por segurança
          </p>
          <p className="mt-2">
            Não abra o aparelho nem mexa na parte elétrica. Se notar cheiro de queimado, faíscas ou o disjuntor desarmando, desligue o equipamento e aguarde o atendimento técnico.
          </p>
        </div>
        <div className="rounded-2xl bg-mac-navy-800 p-6 text-white">
          <p className="text-sm font-semibold text-frost-300">Mensagem que será enviada</p>
          <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-mac-navy-100">{lines.join("\n")}</pre>
          <a
            href={buildWhatsAppUrl(lines.join("\n"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("whatsapp_click", { location: "quick_diagnosis", option: selected.id });
              trackEvent("quote_request", { origin: "quick_diagnosis", option: selected.id });
            }}
            className={buttonClasses("whatsapp", "lg", "mt-5 w-full")}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Enviar pelo WhatsApp
          </a>
          <p className={clsx("mt-4 text-xs text-mac-navy-200")}>
            A avaliação é feita pela equipe técnica. Esta ferramenta não substitui o diagnóstico profissional.
          </p>
        </div>
      </div>
    </div>
  );
}
