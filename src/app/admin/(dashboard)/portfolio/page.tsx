import Link from "next/link";
import Image from "next/image";
import { Pencil, Images } from "lucide-react";
import { getPortfolioItems, portfolioCategories } from "@/lib/portfolio";
import { deletePortfolioItemAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AdminHeader } from "@/components/admin/AdminHeader";

export default async function PortfolioAdminPage() {
  const items = await getPortfolioItems();
  const label = (id: string) => portfolioCategories.find((c) => c.id === id)?.label;

  return (
    <div>
      <AdminHeader title="Portfólio" description="Trabalhos realizados exibidos no site. Sem itens publicados, a seção fica oculta." action={{ href: "/admin/portfolio/novo", label: "Novo trabalho" }} />
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ice-200 bg-white p-12 text-center">
          <Images className="mx-auto h-8 w-8 text-mac-navy-300" aria-hidden="true" />
          <p className="mt-3 text-sm text-slate-500">Nenhum trabalho cadastrado ainda.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl border border-ice-200 bg-white">
              <div className="relative aspect-video bg-ice-100">
                {item.image_url && <Image src={item.image_url} alt={item.title} fill sizes="400px" className="object-cover" />}
                <span className="absolute right-2 top-2 rounded-md bg-mac-navy-900/75 px-2 py-0.5 text-xs font-semibold text-white">{item.images.length} foto(s)</span>
                {!item.active && <span className="absolute left-2 top-2 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-600">Oculto</span>}
              </div>
              <div className="p-4">
                <p className="font-semibold text-mac-navy-800">{item.title}</p>
                <p className="text-xs text-slate-500">{[label(item.category), item.city, `ordem ${item.order}`].filter(Boolean).join(" · ")}</p>
                <div className="mt-3 flex items-center justify-between">
                  <Link href={`/admin/portfolio/${item.id}/editar`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-mac-navy-600 hover:text-mac-sky-600">
                    <Pencil className="h-4 w-4" aria-hidden="true" /> Editar
                  </Link>
                  <DeleteButton action={deletePortfolioItemAction.bind(null, item.id)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
