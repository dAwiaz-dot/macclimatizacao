"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import {
  LayoutDashboard, Package, Tags, Wrench, Images, GalleryHorizontal, MessageSquareQuote, Inbox,
  Megaphone, MapPin, Settings, Search, FileText, MessageCircleQuestion, HelpCircle, Menu, X,
} from "lucide-react";

const groups = [
  { title: "", items: [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/orcamentos", label: "Solicitações de orçamento", icon: Inbox },
  ] },
  { title: "Catálogo", items: [
    { href: "/admin/produtos", label: "Produtos", icon: Package },
    { href: "/admin/categorias", label: "Categorias", icon: Tags },
    { href: "/admin/servicos", label: "Serviços", icon: Wrench },
  ] },
  { title: "Vitrine", items: [
    { href: "/admin/portfolio", label: "Portfólio", icon: Images },
    { href: "/admin/antes-depois", label: "Antes e depois", icon: GalleryHorizontal },
    { href: "/admin/depoimentos", label: "Avaliações", icon: MessageSquareQuote },
    { href: "/admin/campanhas", label: "Banners e campanhas", icon: Megaphone },
  ] },
  { title: "Site", items: [
    { href: "/admin/conteudo", label: "Conteúdo do site", icon: FileText },
    { href: "/admin/diagnostico", label: "Diagnóstico rápido", icon: MessageCircleQuestion },
    { href: "/admin/faq", label: "Perguntas frequentes", icon: HelpCircle },
    { href: "/admin/cidades", label: "Cidades atendidas", icon: MapPin },
    { href: "/admin/seo", label: "SEO", icon: Search },
    { href: "/admin/configuracoes", label: "Configurações gerais", icon: Settings },
  ] },
];

export function AdminNav({ newLeads }: { newLeads: number }) {
  const pathname = usePathname() || "/admin";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav aria-label="Painel" className="space-y-6">
      {groups.map((g) => (
        <div key={g.title || "main"}>
          {g.title && <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-mac-navy-300">{g.title}</p>}
          <ul className="space-y-0.5">
            {g.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={clsx(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active(item.href) ? "bg-white/10 text-white" : "text-mac-navy-100 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="flex-1">{item.label}</span>
                  {item.href === "/admin/orcamentos" && newLeads > 0 && (
                    <span className="rounded-full bg-frost px-1.5 text-[11px] font-bold text-mac-navy-900">{newLeads}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Menu do painel" className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden">
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      <div className="hidden lg:block">{nav}</div>
      {open && <div className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-mac-navy-800 p-4 lg:hidden">{nav}</div>}
    </>
  );
}
