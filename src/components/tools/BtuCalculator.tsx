"use client";

import { useMemo, useRef, useState } from "react";
import { Info, Minus, Plus, Snowflake } from "lucide-react";
import { clsx } from "clsx";
import { calculateBtus, roomOptions, sunOptions, type BtuInput } from "@/lib/btu";
import type { Product } from "@/lib/product-types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ProductCard } from "@/components/sections/ProductCard";

function Stepper({ label, value, onChange, min = 0, max = 30, id }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-mac-navy-800">{label}</label>
      <div className="flex h-12 items-center rounded-xl border border-ice-200 bg-white">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="flex h-full w-12 items-center justify-center text-mac-navy-600 hover:text-mac-sky-600" aria-label={`Diminuir ${label.toLowerCase()}`}>
          <Minus className="h-4 w-4" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
          className="h-full w-full min-w-0 border-x border-ice-200 text-center font-semibold text-mac-navy-800 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="flex h-full w-12 items-center justify-center text-mac-navy-600 hover:text-mac-sky-600" aria-label={`Aumentar ${label.toLowerCase()}`}>
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function BtuCalculator({ products }: { products: Product[] }) {
  const [input, setInput] = useState<BtuInput>({ area: 12, people: 2, electronics: 1, sun: "manha", room: "quarto" });
  const tracked = useRef(false);
  const set = <K extends keyof BtuInput>(k: K, v: BtuInput[K]) => {
    setInput((p) => ({ ...p, [k]: v }));
    if (!tracked.current) {
      tracked.current = true;
      trackEvent("btu_calculator_use");
    }
  };

  const result = useMemo(() => calculateBtus(input), [input]);
  const valid = input.area >= 2 && input.area <= 300;

  const compatible = useMemo(() => {
    if (!result.suggested) return [];
    const exact = products.filter((p) => p.btus === result.suggested && p.availability !== "indisponivel");
    if (exact.length) return exact.slice(0, 3);
    return products
      .filter((p) => p.btus && p.btus >= result.estimate && p.availability !== "indisponivel")
      .sort((a, b) => (a.btus ?? 0) - (b.btus ?? 0))
      .slice(0, 3);
  }, [products, result]);

  const sun = sunOptions.find((s) => s.id === input.sun)!;
  const room = roomOptions.find((r) => r.id === input.room)!;
  const message = [
    "Olá! Usei a calculadora de BTUs do site da Mac Climatização e gostaria de um orçamento.",
    "",
    `Ambiente: ${room.label}`,
    `Área: ${input.area} m²`,
    `Pessoas: ${input.people}`,
    `Equipamentos eletrônicos: ${input.electronics}`,
    `Incidência solar: ${sun.label}`,
    `Estimativa: ${result.estimate.toLocaleString("pt-BR")} BTU/h`,
    result.suggested ? `Capacidade sugerida: ${result.suggested.toLocaleString("pt-BR")} BTUs` : "Capacidade: acima de 60.000 BTUs (precisa de avaliação)",
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form className="card space-y-7 p-6 sm:p-8 lg:col-span-7" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-mac-navy-800">Tipo de ambiente</legend>
          <div className="flex flex-wrap gap-2">
            {roomOptions.map((r) => (
              <button key={r.id} type="button" onClick={() => set("room", r.id)} aria-pressed={input.room === r.id} className={clsx("chip", input.room === r.id && "chip-active")}>
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="area" className="mb-2 flex items-baseline justify-between text-sm font-semibold text-mac-navy-800">
            Área do ambiente
            <span className="font-display text-lg font-extrabold text-mac-sky-500">{input.area} m²</span>
          </label>
          <input id="area" type="range" min={4} max={120} step={1} value={Math.min(120, input.area)} onChange={(e) => set("area", Number(e.target.value))} className="w-full accent-mac-sky-500" />
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <span>ou digite:</span>
            <input type="number" inputMode="decimal" min={2} max={300} value={input.area} onChange={(e) => set("area", Number(e.target.value) || 0)} className="form-input h-10 w-24 py-0" aria-label="Área em metros quadrados" aria-invalid={!valid} />
            <span>m²</span>
          </div>
          {!valid && <p className="mt-2 text-sm text-red-600">Informe uma área entre 2 e 300 m².</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Stepper id="pessoas" label="Pessoas no ambiente" value={input.people} min={1} onChange={(v) => set("people", v)} />
          <Stepper id="eletronicos" label="Eletrônicos (TV, PC…)" value={input.electronics} onChange={(v) => set("electronics", v)} />
        </div>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-mac-navy-800">Incidência solar</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {sunOptions.map((s) => (
              <button key={s.id} type="button" onClick={() => set("sun", s.id)} aria-pressed={input.sun === s.id} className={clsx("rounded-xl border p-3 text-left transition-colors", input.sun === s.id ? "border-mac-sky-500 bg-mac-sky-50" : "border-ice-200 hover:border-mac-sky-300")}>
                <span className="block text-sm font-semibold text-mac-navy-800">{s.label}</span>
                <span className="block text-xs text-slate-500">{s.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </form>

      <div className="lg:col-span-5">
        <div className="sticky top-24 rounded-2xl bg-mac-navy-800 p-6 text-white sm:p-8" aria-live="polite">
          <p className="flex items-center gap-2 text-sm font-semibold text-frost-300">
            <Snowflake className="h-4 w-4" aria-hidden="true" />
            Resultado estimado
          </p>
          {valid ? (
            <>
              <p className="mt-4 font-display text-5xl font-extrabold">
                {result.estimate.toLocaleString("pt-BR")}
                <span className="ml-2 text-lg font-bold text-mac-navy-200">BTU/h</span>
              </p>
              <div className="mt-6 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-sm text-mac-navy-200">Capacidade comercial sugerida</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-frost-300">
                  {result.suggested ? `${result.suggested.toLocaleString("pt-BR")} BTUs` : "Acima de 60.000 BTUs"}
                </p>
                {!result.suggested && <p className="mt-2 text-sm text-mac-navy-100">Para ambientes grandes, o ideal é uma avaliação técnica no local.</p>}
              </div>
            </>
          ) : (
            <p className="mt-4 text-mac-navy-200">Ajuste a área para ver o resultado.</p>
          )}
          <a
            href={buildWhatsAppUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("whatsapp_click", { location: "btu_calculator" });
              trackEvent("quote_request", { origin: "btu_calculator", btus: result.suggested ?? 0 });
            }}
            className={buttonClasses("whatsapp", "lg", clsx("mt-6 w-full", !valid && "pointer-events-none opacity-50"))}
            aria-disabled={!valid}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Pedir orçamento com estes dados
          </a>
          <p className="mt-5 flex gap-2 text-xs leading-relaxed text-mac-navy-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Resultado estimativo, calculado por método simplificado. Não substitui o dimensionamento técnico, que considera isolamento, pé-direito, janelas e outros fatores.
          </p>
        </div>
      </div>

      {valid && compatible.length > 0 && (
        <div className="lg:col-span-12">
          <h2 className="text-2xl font-extrabold text-mac-navy-800">Equipamentos compatíveis no catálogo</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {compatible.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
