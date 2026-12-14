import Link from "next/link";
import { ArrowRight, Images, Inbox, MessageSquareQuote, Package, Plus } from "lucide-react";
import { getProducts } from "@/lib/products";
import { getPortfolioItems } from "@/lib/portfolio";
import { getTestimonials } from "@/lib/testimonials";
import { getLeads, leadStatuses } from "@/lib/leads";
import { AdminHeader } from "@/components/admin/AdminHeader";

export const dynamic = "force-dynamic";

/** Somente números reais vindos do armazenamento — nada estimado. */
export default async function AdminHomePage() {
  const [products, portfolio, testimonials, leads] = await Promise.all([getProducts(), getPortfolioItems(), getTestimonials(), getLeads()]);
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const leadsWeek = leads.filter((l) => new Date(l.created_at).getTime() >= weekAgo).length;
  const newLeads = leads.filter((l) => l.status === "novo");

  const cards = [
    { href: "/admin/orcamentos", label: "Solicitações (7 dias)", value: leadsWeek, sub: `${leads.length} no total`, icon: Inbox },
    { href: "/admin/produtos", label: "Produtos ativos", value: products.filter((p) => p.active).length, sub: `${products.length} cadastrados`, icon: Package },
    { href: "/admin/portfolio", label: "Trabalhos publicados", value: portfolio.filter((p) => p.active).length, sub: `${portfolio.length} cadastrados`, icon: Images },
    { href: "/admin/depoimentos", label: "Avaliações", value: testimonials.length, sub: "cadastradas", icon: MessageSquareQuote },
  ];

  return (
    <div>
      <AdminHeader title="Dashboard" description="Resumo do que está publicado e dos pedidos recebidos pelo formulário." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ icon: Icon, ...c }) => (
          <Link key={c.href} href={c.href} className="rounded-2xl border border-ice-200 bg-white p-5 transition-shadow hover:shadow-soft">
            <Icon className="h-5 w-5 text-mac-sky-500" aria-hidden="true" />
            <p className="mt-4 font-display text-3xl font-extrabold text-mac-navy-800">{c.value}</p>
            <p className="text-sm font-semibold text-mac-navy-700">{c.label}</p>
            <p className="text-xs text-slate-500">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-ice-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-mac-navy-800">Novos contatos aguardando</h2>
            <Link href="/admin/orcamentos?status=novo" className="inline-flex items-center gap-1 text-sm font-semibold text-mac-sky-600">Ver todos <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {newLeads.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">Nenhum contato novo no momento.</p>
          ) : (
            <ul className="mt-4 divide-y divide-ice-100">
              {newLeads.slice(0, 6).map((l) => (
                <li key={l.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                  <span className="font-semibold text-mac-navy-800">{l.name}</span>
                  <span className="text-slate-500">{l.service} · {l.city}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-2xl border border-ice-200 bg-white p-6">
          <h2 className="font-bold text-mac-navy-800">Funil de orçamentos</h2>
          <ul className="mt-4 space-y-2">
            {leadStatuses.map((s) => {
              const n = leads.filter((l) => l.status === s.id).length;
              return (
                <li key={s.id} className="flex items-center justify-between text-sm">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.tone}`}>{s.label}</span>
                  <span className="font-semibold text-mac-navy-800">{n}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-2">
            <Link href="/admin/produtos/novo" className="inline-flex items-center gap-2 text-sm font-semibold text-mac-sky-600"><Plus className="h-4 w-4" /> Novo produto</Link>
            <Link href="/admin/portfolio/novo" className="inline-flex items-center gap-2 text-sm font-semibold text-mac-sky-600"><Plus className="h-4 w-4" /> Novo trabalho no portfólio</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
