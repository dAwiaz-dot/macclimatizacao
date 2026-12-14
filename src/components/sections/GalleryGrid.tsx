"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Images as ImagesIcon, X } from "lucide-react";
import { clsx } from "clsx";
import { portfolioCategories, type PortfolioItem } from "@/lib/portfolio-types";

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

export function GalleryGrid({ items, showFilters = true }: { items: PortfolioItem[]; showFilters?: boolean }) {
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState<{ item: PortfolioItem; index: number } | null>(null);

  const usedCategories = useMemo(
    () => portfolioCategories.filter((c) => items.some((i) => i.category === c.id)),
    [items]
  );
  const filtered = category ? items.filter((i) => i.category === category) : items;

  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((o) => (o ? { ...o, index: (o.index + dir + o.item.images.length) % o.item.images.length } : o)),
    []
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      {showFilters && usedCategories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
          <button type="button" onClick={() => setCategory("")} className={clsx("chip", !category && "chip-active")} aria-pressed={!category}>
            Todos
          </button>
          {usedCategories.map((c) => (
            <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={clsx("chip", category === c.id && "chip-active")} aria-pressed={category === c.id}>
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.id} className="group card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen({ item, index: 0 })}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-ice-100"
              aria-label={`Ampliar fotos: ${item.title}`}
            >
              <Image
                src={item.images[0]}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              {item.images.length > 1 && (
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-mac-navy-900/75 px-2.5 py-1 text-xs font-semibold text-white">
                  <ImagesIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.images.length}
                </span>
              )}
            </button>
            <div className="p-5">
              <h3 className="font-bold text-mac-navy-800">{item.title}</h3>
              {item.description && <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{item.description}</p>}
              {(item.city || item.service_date) && (
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  {item.city && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.city}
                    </span>
                  )}
                  {item.service_date && <span>{formatDate(item.service_date)}</span>}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-mac-navy-900/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={open.item.title}
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <p className="font-semibold">
              {open.item.title}
              {open.item.images.length > 1 && (
                <span className="ml-2 text-sm font-normal text-mac-navy-200">
                  {open.index + 1} / {open.item.images.length}
                </span>
              )}
            </p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Fechar" autoFocus className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative mt-4 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={open.item.images[open.index]} alt={`${open.item.title} — foto ${open.index + 1}`} fill sizes="100vw" className="object-contain" />
            {open.item.images.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
          {open.item.description && (
            <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-mac-navy-100" onClick={(e) => e.stopPropagation()}>
              {open.item.description}
            </p>
          )}
        </div>
      )}
    </>
  );
}
