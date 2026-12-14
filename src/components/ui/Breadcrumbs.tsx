import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteUrl } from "@/data/company";
import { JsonLd } from "./JsonLd";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  const all: Crumb[] = [{ label: "Início", href: "/" }, ...items];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `${siteUrl}${c.href === "/" ? "" : c.href}` } : {}),
          })),
        }}
      />
      <nav aria-label="Você está em" className="text-sm">
        <ol className={light ? "flex flex-wrap items-center gap-1 text-mac-navy-200" : "flex flex-wrap items-center gap-1 text-slate-500"}>
          {all.map((c, i) => (
            <li key={c.label} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className={light ? "hover:text-white" : "hover:text-mac-sky-600"}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={light ? "text-white" : "font-medium text-mac-navy-700"}>
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
