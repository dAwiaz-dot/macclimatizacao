import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicProducts } from "@/lib/products";
import { ProductCard } from "./ProductCard";

/** Produtos em destaque na página inicial. Se nenhum estiver marcado, mostra os mais recentes. Some se não houver produtos. */
export async function FeaturedProducts() {
  const products = await getPublicProducts();
  if (products.length === 0) return null;
  const featured = products.filter((p) => p.featured);
  const list = (featured.length ? featured : products).slice(0, 6);

  return (
    <section id="produtos" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Produtos"
            title="Equipamentos e insumos"
            description="Disponibilidade e valores confirmados no atendimento. Peça seu orçamento pelo WhatsApp."
          />
          <Link href="/produtos" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700">
            Ver catálogo completo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
