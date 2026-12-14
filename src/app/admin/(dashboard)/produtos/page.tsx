import Link from "next/link";
import Image from "next/image";
import { Pencil, Star, Eye, EyeOff, Package } from "lucide-react";
import { getProducts } from "@/lib/products";
import { formatPrice } from "@/lib/product-types";
import { deleteProductAction, setProductOrderAction, toggleProductAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AdminHeader } from "@/components/admin/AdminHeader";

export default async function ProdutosPage() {
  const products = await getProducts();

  return (
    <div>
      <AdminHeader title="Produtos" description="Catálogo exibido em /produtos. Inativos ficam ocultos do site." action={{ href: "/admin/produtos/novo", label: "Novo produto" }} />

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ice-200 bg-white p-12 text-center">
          <Package className="mx-auto h-8 w-8 text-mac-navy-300" aria-hidden="true" />
          <p className="mt-3 text-sm text-slate-500">Nenhum produto cadastrado ainda.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-ice-200 bg-white">
          <ul className="divide-y divide-ice-100">
            {products.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ice-100">
                  {p.image_url && <Image src={p.image_url} alt="" fill sizes="64px" className="object-contain p-1" />}
                </div>
                <div className="min-w-[180px] flex-1">
                  <p className="font-semibold text-mac-navy-800">{p.name}</p>
                  <p className="text-xs text-slate-500">
                    {[p.brand, p.category, p.btus ? `${p.btus.toLocaleString("pt-BR")} BTUs` : "", formatPrice(p.price)].filter(Boolean).join(" · ")}
                  </p>
                  <div className="mt-1 flex gap-1.5">
                    {!p.active && <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">Inativo</span>}
                    {p.featured && <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-700">Destaque</span>}
                  </div>
                </div>
                <form action={setProductOrderAction.bind(null, p.id)} className="flex items-center gap-1.5">
                  <label className="text-xs text-slate-500" htmlFor={`o-${p.id}`}>Ordem</label>
                  <input id={`o-${p.id}`} name="order" type="number" defaultValue={p.order} className="form-input h-9 w-16 px-2 py-0 text-center" />
                  <button className="h-9 rounded-lg border border-ice-200 px-2 text-xs font-semibold text-mac-navy-600 hover:bg-ice-100">OK</button>
                </form>
                <div className="flex items-center gap-1">
                  <form action={toggleProductAction.bind(null, p.id, "featured", !p.featured)}>
                    <button className={p.featured ? "flex h-9 w-9 items-center justify-center rounded-lg text-amber-500 hover:bg-amber-50" : "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-ice-100"} aria-label={p.featured ? "Tirar dos destaques" : "Destacar na página inicial"} title="Destaque">
                      <Star className={p.featured ? "h-4 w-4 fill-current" : "h-4 w-4"} />
                    </button>
                  </form>
                  <form action={toggleProductAction.bind(null, p.id, "active", !p.active)}>
                    <button className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-ice-100" aria-label={p.active ? "Desativar" : "Ativar"} title={p.active ? "Desativar" : "Ativar"}>
                      {p.active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                  </form>
                  <Link href={`/admin/produtos/${p.id}/editar`} className="flex h-9 w-9 items-center justify-center rounded-lg text-mac-navy-600 hover:bg-ice-100" aria-label="Editar">
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <DeleteButton action={deleteProductAction.bind(null, p.id)} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
