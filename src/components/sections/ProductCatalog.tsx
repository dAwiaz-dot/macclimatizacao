"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { clsx } from "clsx";
import type { Product } from "@/lib/product-types";
import { ProductCard } from "./ProductCard";

type Sort = "relevancia" | "nome" | "btus-asc" | "btus-desc" | "preco-asc";

export function ProductCatalog({ products, initialBtus }: { products: Product[]; initialBtus?: number }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [technology, setTechnology] = useState("");
  const [btus, setBtus] = useState(initialBtus ? String(initialBtus) : "");
  const [sort, setSort] = useState<Sort>("relevancia");

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category).filter(Boolean))).sort(), [products]);
  const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort(), [products]);
  const btuOptions = useMemo(
    () => Array.from(new Set(products.map((p) => p.btus).filter((b): b is number => b !== null))).sort((a, b) => a - b),
    [products]
  );
  const hasTech = products.some((p) => p.technology);

  const filtered = useMemo(() => {
    const q = query
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .trim();
    let list = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (brand && p.brand !== brand) return false;
      if (technology && p.technology !== technology) return false;
      if (btus && String(p.btus) !== btus) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.model} ${p.category}`
          .normalize("NFD")
          .replace(/[̀-ͯ]/g, "")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      relevancia: () => 0,
      nome: (a, b) => a.name.localeCompare(b.name, "pt-BR"),
      "btus-asc": (a, b) => (a.btus ?? Infinity) - (b.btus ?? Infinity),
      "btus-desc": (a, b) => (b.btus ?? -1) - (a.btus ?? -1),
      "preco-asc": (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
    };
    list = [...list].sort(by[sort]);
    return list;
  }, [products, query, category, brand, technology, btus, sort]);

  const activeFilters = [category, brand, technology, btus].filter(Boolean).length;

  return (
    <div>
      <div className="card p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Pesquisar produtos</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar por nome, marca ou modelo"
              className="form-input pl-11"
            />
          </label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex">
            {brands.length > 1 && (
              <select aria-label="Marca" value={brand} onChange={(e) => setBrand(e.target.value)} className="form-input lg:w-40">
                <option value="">Todas as marcas</option>
                {brands.map((b) => <option key={b}>{b}</option>)}
              </select>
            )}
            {btuOptions.length > 1 && (
              <select aria-label="Capacidade" value={btus} onChange={(e) => setBtus(e.target.value)} className="form-input lg:w-40">
                <option value="">Todas as capacidades</option>
                {btuOptions.map((b) => <option key={b} value={b}>{b.toLocaleString("pt-BR")} BTUs</option>)}
              </select>
            )}
            {hasTech && (
              <select aria-label="Tecnologia" value={technology} onChange={(e) => setTechnology(e.target.value)} className="form-input lg:w-40">
                <option value="">Toda tecnologia</option>
                <option value="inverter">Inverter</option>
                <option value="convencional">Convencional</option>
              </select>
            )}
            <select aria-label="Ordenar" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="form-input lg:w-44">
              <option value="relevancia">Ordenar: destaque</option>
              <option value="nome">Nome (A–Z)</option>
              <option value="btus-asc">Menor capacidade</option>
              <option value="btus-desc">Maior capacidade</option>
              <option value="preco-asc">Menor preço</option>
            </select>
          </div>
        </div>
        {categories.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Categorias">
            <button type="button" onClick={() => setCategory("")} className={clsx("chip", !category && "chip-active")} aria-pressed={!category}>
              Todos
            </button>
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)} className={clsx("chip", category === c && "chip-active")} aria-pressed={category === c}>
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-slate-500" aria-live="polite">
        <span>
          {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
        </span>
        {(activeFilters > 0 || query) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("");
              setBrand("");
              setTechnology("");
              setBtus("");
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-mac-sky-600 hover:text-mac-sky-700"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Limpar filtros
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-ice-200 p-10 text-center text-slate-500">
          Nenhum produto encontrado com esses filtros. Fale com a gente pelo WhatsApp que verificamos a disponibilidade.
        </p>
      )}
    </div>
  );
}
