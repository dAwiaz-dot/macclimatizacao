import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { ProductGallery } from "@/components/sections/ProductGallery";
import { ProductCard } from "@/components/sections/ProductCard";
import { ProductViewTracker } from "@/components/analytics/ProductViewTracker";
import { getProductBySlug, getPublicProducts } from "@/lib/products";
import { availabilityLabel, cycleLabel, formatPrice, technologyLabel } from "@/lib/product-types";
import { whatsAppUrlForProduct } from "@/lib/whatsapp";
import { siteUrl } from "@/data/company";

type Props = { params: { slug: string } };
export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProductBySlug(params.slug);
  if (!p) return { robots: { index: false } };
  const title = [p.name, p.brand, p.btus ? `${p.btus.toLocaleString("pt-BR")} BTUs` : ""].filter(Boolean).join(" · ");
  const description = (p.description || `${p.name} disponível na Mac Climatização em Alfenas. Peça seu orçamento pelo WhatsApp.`).slice(0, 160);
  return {
    title,
    description,
    alternates: { canonical: `/produtos/${p.slug}` },
    openGraph: { title, description, url: `/produtos/${p.slug}`, images: p.image_url ? [p.image_url] : undefined },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  const related = (await getPublicProducts()).filter((p) => p.id !== product.id && (p.category === product.category || p.btus === product.btus)).slice(0, 3);

  const specs: [string, string][] = (
    [
      ["Marca", product.brand],
      ["Modelo", product.model],
      ["Capacidade", product.btus ? `${product.btus.toLocaleString("pt-BR")} BTUs` : ""],
      ["Tecnologia", product.technology ? technologyLabel[product.technology] : ""],
      ["Ciclo", product.cycle ? cycleLabel[product.cycle] : ""],
      ["Tensão", product.voltage],
      ["Classificação energética", product.energy_class],
      ["Categoria", product.category],
    ] as [string, string][]
  ).filter(([, v]) => v);

  return (
    <>
      <ProductViewTracker slug={product.slug} name={product.name} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
          ...(product.model ? { model: product.model, mpn: product.model } : {}),
          ...(product.description ? { description: product.description } : {}),
          image: product.images.map((i) => `${siteUrl}${i}`),
          url: `${siteUrl}/produtos/${product.slug}`,
          ...(product.price !== null
            ? {
                offers: {
                  "@type": "Offer",
                  price: product.price.toFixed(2),
                  priceCurrency: "BRL",
                  availability: product.availability === "indisponivel" ? "https://schema.org/OutOfStock" : product.availability === "sob-encomenda" ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
                  seller: { "@id": `${siteUrl}/#organization` },
                },
              }
            : {}),
        }}
      />
      <section className="bg-white pb-16 pt-8 sm:pb-24">
        <Container>
          <Breadcrumbs items={[{ label: "Produtos", href: "/produtos" }, { label: product.name }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <ProductGallery images={product.images} alt={product.name} />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">{[product.brand, product.category].filter(Boolean).join(" · ")}</p>
              <h1 className="mt-2 text-3xl font-extrabold leading-tight text-mac-navy-800 sm:text-4xl">{product.name}</h1>
              {product.model && <p className="mt-2 text-slate-500">Modelo {product.model}</p>}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <p className="font-display text-3xl font-extrabold text-mac-navy-800">{formatPrice(product.price)}</p>
                <span className={product.availability === "disponivel" ? "rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700" : "rounded-full bg-ice-100 px-3 py-1 text-sm font-semibold text-mac-navy-600"}>
                  {availabilityLabel[product.availability]}
                </span>
              </div>
              {product.price !== null && <p className="mt-1 text-xs text-slate-500">Valor do equipamento. Instalação orçada à parte.</p>}
              <TrackedLink
                href={whatsAppUrlForProduct(product)}
                event="whatsapp_click"
                eventParams={{ location: "product_page", product: product.slug }}
                className={buttonClasses("whatsapp", "lg", "mt-8 w-full sm:w-auto")}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar orçamento deste produto
              </TrackedLink>
              {product.description && (
                <div className="mt-10">
                  <h2 className="text-lg font-extrabold text-mac-navy-800">Descrição</h2>
                  <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">{product.description}</p>
                </div>
              )}
              {specs.length > 0 && (
                <div className="mt-10">
                  <h2 className="text-lg font-extrabold text-mac-navy-800">Especificações</h2>
                  <dl className="mt-3 divide-y divide-ice-200 border-y border-ice-200">
                    {specs.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-3 text-sm">
                        <dt className="text-slate-500">{k}</dt>
                        <dd className="text-right font-semibold text-mac-navy-800">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <p className="mt-8 text-sm text-slate-500">
                Em dúvida sobre a capacidade? <Link href="/calculadora-de-btus" className="font-semibold text-mac-sky-600 hover:underline">Use a calculadora de BTUs</Link>.
              </p>
            </div>
          </div>
        </Container>
      </section>
      {related.length > 0 && (
        <section className="bg-ice-100 py-16 sm:py-20">
          <Container>
            <h2 className="text-2xl font-extrabold text-mac-navy-800">Você também pode gostar</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
