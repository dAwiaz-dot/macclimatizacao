import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicPortfolioItems } from "@/lib/portfolio";
import { GalleryGrid } from "./GalleryGrid";

/** Prévia do portfólio na página inicial. Não aparece se não houver trabalhos publicados. */
export async function Gallery({ limit = 6 }: { limit?: number }) {
  const items = await getPublicPortfolioItems();
  if (items.length === 0) return null;

  return (
    <section id="trabalhos" className="bg-ice-100 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Trabalhos realizados" title="Serviços entregues em Alfenas e região" />
          <Link href="/trabalhos-realizados" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700">
            Ver todos os trabalhos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12">
          <GalleryGrid items={items.slice(0, limit)} showFilters={false} />
        </div>
      </Container>
    </section>
  );
}
