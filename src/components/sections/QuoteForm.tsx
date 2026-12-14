"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { clsx } from "clsx";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { isValidPhone, maskPhone } from "@/lib/phone";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type ServiceOption = { slug: string; name: string };

const capacityOptions = ["Não sei", "9.000 BTUs", "12.000 BTUs", "18.000 BTUs", "24.000 BTUs", "30.000 BTUs ou mais"];

type Group = "compra" | "aparelho" | "infra" | "insumos" | "outro";
function groupOf(slug: string): Group {
  if (slug === "venda-de-ar-condicionado" || slug === "instalacao-de-ar-condicionado") return "compra";
  if (slug === "infraestrutura-para-ar-condicionado") return "infra";
  if (slug === "venda-de-insumos") return "insumos";
  if (slug === "outro") return "outro";
  return "aparelho";
}

const steps = ["Serviço", "Equipamento", "Contato", "Detalhes"];

function Field({ label, error, children, hint }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && <span role="alert" className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}

export function QuoteForm({
  services,
  cities,
  initialService,
  id = "orcamento",
}: {
  services: ServiceOption[];
  cities: string[];
  initialService?: string;
  id?: string;
}) {
  const [step, setStep] = useState(initialService ? 1 : 0);
  const [service, setService] = useState(initialService ?? "");
  const [equip, setEquip] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({ name: "", phone: "", city: "" });
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const startedAt = useRef(Date.now());
  const topRef = useRef<HTMLDivElement>(null);

  const all = [...services, { slug: "outro", name: "Outro / não sei qual serviço" }];
  const serviceName = all.find((s) => s.slug === service)?.name ?? "";
  const group = groupOf(service);
  const setE = (k: string, v: string) => setEquip((e) => ({ ...e, [k]: v }));

  function go(to: number) {
    setErrors({});
    setStep(to);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function validate(current: number): boolean {
    const e: Record<string, string> = {};
    if (current === 0 && !service) e.service = "Escolha o serviço desejado.";
    if (current === 2) {
      if (contact.name.trim().length < 2) e.name = "Informe seu nome.";
      if (!isValidPhone(contact.phone)) e.phone = "Informe um telefone com DDD, ex.: (35) 99999-9999.";
      if (!contact.city.trim()) e.city = "Informe sua cidade.";
    }
    if (current === 3 && !consent) e.consent = "Para enviarmos o orçamento, precisamos do seu consentimento.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const equipmentLabels: Record<string, string> = {
    ambiente: "Ambiente",
    area: "Área (m²)",
    possui: "Já possui o aparelho",
    capacidade: "Capacidade",
    marca: "Marca",
    quantidade: "Quantidade de aparelhos",
    problema: "Problema",
    obra: "Situação do imóvel",
    pontos: "Pontos de ar-condicionado",
    item: "Item procurado",
  };

  function submit() {
    if (!validate(3)) return;
    const equipment = Object.fromEntries(
      Object.entries(equip)
        .filter(([, v]) => v && v !== "Não sei")
        .map(([k, v]) => [equipmentLabels[k] ?? k, v])
    );
    const lines = [
      "Olá! Encontrei a Mac Climatização pelo site e gostaria de solicitar um orçamento.",
      "",
      `Serviço: ${serviceName}`,
      ...Object.entries(equipment).map(([k, v]) => `${k}: ${v}`),
      `Nome: ${contact.name.trim()}`,
      `Telefone: ${contact.phone}`,
      `Cidade: ${contact.city.trim()}`,
      details.trim() && `Detalhes: ${details.trim()}`,
    ].filter(Boolean);

    // Abre o WhatsApp ainda dentro do clique (evita bloqueio de pop-up)
    // e grava a solicitação em paralelo.
    // Sem "noopener" nos features: com ele o navegador sempre devolve null.
    const win = window.open(buildWhatsAppUrl(lines.join("\n")), "_blank");
    if (win) win.opener = null;
    fetch("/api/orcamento", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        origin: "formulario",
        service: serviceName,
        equipment,
        name: contact.name,
        phone: contact.phone,
        city: contact.city,
        details,
        consent,
        website,
        elapsedMs: Date.now() - startedAt.current,
      }),
    })
      .then((r) => r.ok && trackEvent("generate_lead", { service }))
      .catch(() => undefined);

    trackEvent("form_submit", { service });
    trackEvent("quote_request", { origin: "form", service });
    trackEvent("whatsapp_click", { location: "quote_form" });
    if (!win) window.location.href = buildWhatsAppUrl(lines.join("\n"));
    setDone(true);
  }

  if (done) {
    return (
      <div className="card p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-extrabold text-mac-navy-800">Solicitação pronta!</h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          Abrimos o WhatsApp com a sua mensagem preenchida. É só tocar em enviar para falar com a nossa equipe.
        </p>
        <button type="button" onClick={() => { setDone(false); setStep(0); setService(""); setEquip({}); setDetails(""); }} className="mt-6 text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700">
          Fazer outra solicitação
        </button>
      </div>
    );
  }

  return (
    <div ref={topRef} id={id} className="card scroll-mt-28 overflow-hidden">
      <ol className="grid grid-cols-4 border-b border-ice-200 bg-ice-50" aria-label="Etapas">
        {steps.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className={clsx("relative px-2 py-3 text-center text-xs font-semibold sm:text-sm", i === step ? "text-mac-sky-600" : i < step ? "text-mac-navy-700" : "text-slate-500")}>
            <span className="hidden sm:inline">{i + 1}. </span>
            {label}
            <span className={clsx("absolute inset-x-0 bottom-0 h-0.5", i <= step ? "bg-mac-sky-500" : "bg-transparent")} aria-hidden="true" />
          </li>
        ))}
      </ol>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 3) {
            if (validate(step)) go(step + 1);
          } else submit();
        }}
        className="p-6 sm:p-8"
      >
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Deixe em branco<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
        </div>

        {step === 0 && (
          <fieldset>
            <legend className="text-lg font-extrabold text-mac-navy-800">Qual serviço você precisa?</legend>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {all.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => { setService(s.slug); setEquip({}); go(1); }}
                  aria-pressed={service === s.slug}
                  className={clsx("rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-colors", service === s.slug ? "border-mac-sky-500 bg-mac-sky-50 text-mac-sky-700" : "border-ice-200 text-mac-navy-800 hover:border-mac-sky-300")}
                >
                  {s.name}
                </button>
              ))}
            </div>
            {errors.service && <p role="alert" className="mt-3 text-sm text-red-600">{errors.service}</p>}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="text-lg font-extrabold text-mac-navy-800">Sobre o equipamento</legend>
            <p className="mt-1 text-sm text-slate-500">{serviceName} · todos os campos são opcionais</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {group === "compra" && (
                <>
                  <Field label="Ambiente">
                    <select className="form-input" value={equip.ambiente ?? ""} onChange={(e) => setE("ambiente", e.target.value)}>
                      <option value="">Selecione</option>
                      {["Quarto", "Sala", "Escritório", "Cozinha / área gourmet", "Loja / comércio", "Outro"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Área aproximada (m²)">
                    <input className="form-input" inputMode="numeric" value={equip.area ?? ""} onChange={(e) => setE("area", e.target.value.replace(/[^\d,.]/g, "").slice(0, 6))} placeholder="Ex.: 12" />
                  </Field>
                  {service === "instalacao-de-ar-condicionado" && (
                    <Field label="Já possui o aparelho?">
                      <select className="form-input" value={equip.possui ?? ""} onChange={(e) => setE("possui", e.target.value)}>
                        <option value="">Selecione</option>
                        <option>Sim</option>
                        <option>Não, preciso comprar</option>
                      </select>
                    </Field>
                  )}
                  <Field label="Capacidade desejada" hint="Não sabe? Use a calculadora de BTUs.">
                    <select className="form-input" value={equip.capacidade ?? ""} onChange={(e) => setE("capacidade", e.target.value)}>
                      {capacityOptions.map((o) => <option key={o} value={o === "Não sei" ? "" : o}>{o}</option>)}
                    </select>
                  </Field>
                </>
              )}
              {group === "aparelho" && (
                <>
                  <Field label="Marca do aparelho">
                    <input className="form-input" value={equip.marca ?? ""} onChange={(e) => setE("marca", e.target.value.slice(0, 40))} placeholder="Ex.: Samsung, LG, Midea" />
                  </Field>
                  <Field label="Capacidade">
                    <select className="form-input" value={equip.capacidade ?? ""} onChange={(e) => setE("capacidade", e.target.value)}>
                      {capacityOptions.map((o) => <option key={o} value={o === "Não sei" ? "" : o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Quantidade de aparelhos">
                    <input className="form-input" inputMode="numeric" value={equip.quantidade ?? ""} onChange={(e) => setE("quantidade", e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="Ex.: 1" />
                  </Field>
                  {service === "manutencao-corretiva-e-reparos" && (
                    <Field label="O que está acontecendo?">
                      <select className="form-input" value={equip.problema ?? ""} onChange={(e) => setE("problema", e.target.value)}>
                        <option value="">Selecione</option>
                        {["Não está gelando", "Está pingando água", "Está fazendo barulho", "Está com mau cheiro", "Não está ligando", "Apresenta código de erro", "Outro"].map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                  )}
                </>
              )}
              {group === "infra" && (
                <>
                  <Field label="Situação do imóvel">
                    <select className="form-input" value={equip.obra ?? ""} onChange={(e) => setE("obra", e.target.value)}>
                      <option value="">Selecione</option>
                      {["Em construção", "Em reforma", "Imóvel pronto"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Quantos pontos de ar?">
                    <input className="form-input" inputMode="numeric" value={equip.pontos ?? ""} onChange={(e) => setE("pontos", e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="Ex.: 2" />
                  </Field>
                </>
              )}
              {group === "insumos" && (
                <div className="sm:col-span-2">
                  <Field label="O que você procura?">
                    <input className="form-input" value={equip.item ?? ""} onChange={(e) => setE("item", e.target.value.slice(0, 100))} placeholder="Ex.: tubulação de cobre, suporte, dreno" />
                  </Field>
                </div>
              )}
              {group === "outro" && (
                <p className="text-sm text-slate-600 sm:col-span-2">Sem problema — você poderá explicar tudo na última etapa.</p>
              )}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="text-lg font-extrabold text-mac-navy-800">Seus dados para contato</legend>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Nome" error={errors.name}>
                  <input className="form-input" autoComplete="name" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value.slice(0, 80) }))} aria-invalid={!!errors.name} placeholder="Seu nome" />
                </Field>
              </div>
              <Field label="Telefone / WhatsApp" error={errors.phone}>
                <input className="form-input" type="tel" inputMode="tel" autoComplete="tel-national" value={contact.phone} onChange={(e) => setContact((c) => ({ ...c, phone: maskPhone(e.target.value) }))} aria-invalid={!!errors.phone} placeholder="(35) 99999-9999" />
              </Field>
              <Field label="Cidade" error={errors.city}>
                <input className="form-input" list="quote-cidades" autoComplete="address-level2" value={contact.city} onChange={(e) => setContact((c) => ({ ...c, city: e.target.value.slice(0, 60) }))} aria-invalid={!!errors.city} placeholder="Ex.: Alfenas" />
                <datalist id="quote-cidades">{cities.map((c) => <option key={c} value={c} />)}</datalist>
              </Field>
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="text-lg font-extrabold text-mac-navy-800">Algo mais que devemos saber?</legend>
            <div className="mt-5">
              <Field label="Descrição (opcional)" hint="Fotos podem ser enviadas depois, direto no WhatsApp.">
                <textarea className="form-input min-h-[120px]" value={details} onChange={(e) => setDetails(e.target.value.slice(0, 1200))} placeholder="Ex.: melhor horário para contato, detalhes do local…" />
              </Field>
            </div>
            <label className="mt-5 flex items-start gap-3 text-sm text-slate-600">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 rounded border-ice-200 accent-mac-sky-500" aria-invalid={!!errors.consent} />
              <span>
                Autorizo a Mac Climatização a guardar meu nome, telefone e cidade para retornar este orçamento, conforme a{" "}
                <Link href="/politica-de-privacidade" className="font-semibold text-mac-sky-600 underline">política de privacidade</Link>.
              </span>
            </label>
            {errors.consent && <p role="alert" className="mt-2 text-sm text-red-600">{errors.consent}</p>}
          </fieldset>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-ice-100 pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className={buttonClasses("ghost", "md")}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar
            </button>
          ) : <span />}
          {step === 0 ? null : step < 3 ? (
            <button type="submit" className={buttonClasses("primary", "md")}>
              Continuar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button type="submit" className={buttonClasses("whatsapp", "md")}>
              <WhatsAppIcon className="h-5 w-5" />
              Enviar pelo WhatsApp
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
