import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { getPublicProducts } from "@/lib/products";
import { getContent, defaultSeo } from "@/lib/site-content";
import { whatsAppUrlFor } from "@/lib/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo", defaultSeo);
  return {
    title: "Ar-condicionado e insumos à venda em Alfenas",
    description: seo.productsDescription,
    alternates: { canonical: "/produtos" },
  };
}

export const revalidate = 3600;

export default async function ProdutosPage({ searchParams }: { searchParams: { btus?: string } }) {
  const products = await getPublicProducts();
  const initialBtus = Number(searchParams.btus) || undefined;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Produtos" }]}
        eyebrow="Catálogo"
        title="Ar-condicionado e insumos"
        description="Valores e disponibilidade confirmados no atendimento. Escolha o modelo e peça o orçamento pelo WhatsApp."
      />
      <section className="bg-white py-12 sm:py-16">
        <Container>
          {products.length > 0 ? (
            <ProductCatalog products={products} initialBtus={initialBtus} />
          ) : (
            <div className="card mx-auto max-w-xl p-10 text-center">
              <p className="text-lg font-bold text-mac-navy-800">Consulte os equipamentos disponíveis</p>
              <p className="mt-2 text-slate-600">Fale com a equipe e informe o ambiente — indicamos o modelo ideal.</p>
              <TrackedLink href={whatsAppUrlFor("products")} event="whatsapp_click" eventParams={{ location: "products_empty" }} className={buttonClasses("whatsapp", "lg", "mt-6")}>
                <WhatsAppIcon className="h-5 w-5" />
                Consultar pelo WhatsApp
              </TrackedLink>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
