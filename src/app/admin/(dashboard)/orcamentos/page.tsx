import { Download, Inbox, MessageCircle, Search } from "lucide-react";
import { getLeads, leadStatuses } from "@/lib/leads";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteLeadAction, updateLeadAction } from "./actions";
import { filterLeads } from "./filter";

export const dynamic = "force-dynamic";

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

export default async function OrcamentosPage({ searchParams }: { searchParams: { q?: string; status?: string } }) {
  const all = await getLeads();
  const leads = filterLeads(all, searchParams.q, searchParams.status);
  const exportQs = new URLSearchParams(Object.entries(searchParams).filter(([, v]) => v) as [string, string][]).toString();

  return (
    <div>
      <AdminHeader title="Solicitações de orçamento" description="Pedidos enviados pelo formulário do site. Cliques no WhatsApp que não passaram pelo formulário não aparecem aqui.">
        <a href={`/admin/orcamentos/exportar${exportQs ? `?${exportQs}` : ""}`} className="inline-flex h-11 items-center gap-2 rounded-xl border border-ice-200 bg-white px-4 text-sm font-semibold text-mac-navy-700 hover:bg-ice-100">
          <Download className="h-4 w-4" aria-hidden="true" /> Exportar CSV
        </a>
      </AdminHeader>

      <form className="mb-4 flex flex-col gap-2 sm:flex-row" role="search">
        <label className="relative flex-1">
          <span className="sr-only">Pesquisar</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input name="q" defaultValue={searchParams.q} placeholder="Nome, telefone, cidade, serviço…" className="form-input pl-10" />
        </label>
        <select name="status" defaultValue={searchParams.status ?? ""} className="form-input sm:w-56" aria-label="Status">
          <option value="">Todos os status</option>
          {leadStatuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <button className="h-12 rounded-xl bg-mac-navy-800 px-5 text-sm font-semibold text-white hover:bg-mac-navy-700">Filtrar</button>
      </form>

      <div className="mb-6 flex flex-wrap gap-2 text-xs">
        {leadStatuses.map((s) => (
          <span key={s.id} className={`rounded-full px-2.5 py-1 font-semibold ${s.tone}`}>
            {s.label}: {all.filter((l) => l.status === s.id).length}
          </span>
        ))}
      </div>

      {leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ice-200 bg-white p-12 text-center">
          <Inbox className="mx-auto h-8 w-8 text-mac-navy-300" aria-hidden="true" />
          <p className="mt-3 text-sm text-slate-500">{all.length ? "Nenhuma solicitação com esses filtros." : "Nenhuma solicitação recebida ainda."}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {leads.map((l) => {
            const st = leadStatuses.find((s) => s.id === l.status) ?? leadStatuses[0];
            return (
              <li key={l.id}>
                <details className="group rounded-2xl border border-ice-200 bg-white">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1 p-4 [&::-webkit-details-marker]:hidden">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${st.tone}`}>{st.label}</span>
                    <span className="font-semibold text-mac-navy-800">{l.name}</span>
                    <span className="text-sm text-slate-500">{l.service}</span>
                    <span className="text-sm text-slate-500">{l.city}</span>
                    <span className="ml-auto text-xs text-slate-400">{fmt(l.created_at)}</span>
                  </summary>
                  <div className="grid gap-6 border-t border-ice-100 p-4 lg:grid-cols-2">
                    <dl className="space-y-1.5 text-sm">
                      <div className="flex gap-2"><dt className="text-slate-500">Telefone:</dt><dd className="font-semibold">{l.phone}</dd></div>
                      {Object.entries(l.equipment).map(([k, v]) => (
                        <div key={k} className="flex gap-2"><dt className="text-slate-500">{k}:</dt><dd>{v}</dd></div>
                      ))}
                      {l.details && <div><dt className="text-slate-500">Detalhes:</dt><dd className="whitespace-pre-line">{l.details}</dd></div>}
                      <div className="pt-2">
                        <a href={buildWhatsAppUrl(`Olá, ${l.name}! Aqui é da Mac Climatização, sobre o seu pedido de orçamento (${l.service}).`, `55${l.phone.replace(/\D/g, "")}`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-whatsapp-600 px-3 text-xs font-semibold text-white hover:bg-whatsapp-700">
                          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Responder no WhatsApp
                        </a>
                      </div>
                    </dl>
                    <div>
                    <form action={updateLeadAction.bind(null, l.id)} className="space-y-3">
                      <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-mac-navy-700">Status</span>
                        <select name="status" defaultValue={l.status} className="form-input">
                          {leadStatuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                        </select>
                      </label>
                      <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-mac-navy-700">Anotações internas</span>
                        <textarea name="notes" defaultValue={l.notes} className="form-input min-h-[80px]" maxLength={2000} />
                      </label>
                      <button className="h-10 rounded-xl bg-mac-sky-500 px-4 text-sm font-semibold text-white hover:bg-mac-sky-600">Salvar</button>
                    </form>
                    <div className="mt-3 flex items-center justify-end gap-1 text-xs text-slate-500">
                      Excluir solicitação
                      <DeleteButton action={deleteLeadAction.bind(null, l.id)} />
                    </div>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
