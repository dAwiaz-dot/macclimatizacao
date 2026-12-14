import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { getPublicPortfolioItems } from "@/lib/portfolio";
import { getContent, defaultSeo } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo", defaultSeo);
  return {
    title: "Trabalhos realizados",
    description: seo.portfolioDescription,
    alternates: { canonical: "/trabalhos-realizados" },
  };
}

export const revalidate = 3600;

export default async function TrabalhosPage() {
  const items = await getPublicPortfolioItems();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Trabalhos realizados" }]}
        eyebrow="Portfólio"
        title="Trabalhos realizados"
        description="Instalações, higienizações, manutenções e infraestrutura em Alfenas e região."
      />
      {items.length > 0 && (
        <section className="bg-white py-12 sm:py-16">
          <Container>
            <GalleryGrid items={items} />
          </Container>
        </section>
      )}
      <BeforeAfter limit={20} />
      <Testimonials />
      <div className="pt-16 sm:pt-20">
        <FinalCTA />
      </div>
    </>
  );
}
