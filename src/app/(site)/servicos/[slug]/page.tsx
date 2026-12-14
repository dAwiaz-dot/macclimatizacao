import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SmartImage } from "@/components/ui/SmartImage";
import { JsonLd } from "@/components/ui/JsonLd";
import { buttonClasses } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { services as baseServices } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import { getServiceBySlug, getServices } from "@/lib/services-content";
import { getPublicPortfolioItems } from "@/lib/portfolio";
import { faqSchema, getServiceSchema } from "@/lib/schema";
import { whatsAppUrlForService } from "@/lib/whatsapp";

type Props = { params: { slug: string } };

export const revalidate = 3600;

export function generateStaticParams() {
  return baseServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug);
  if (!service) return {};
  const title = `${service.name} em Alfenas e região`;
  return {
    title,
    description: `${service.shortDescription} Atendimento da Mac Climatização em Alfenas e região. Peça seu orçamento.`,
    alternates: { canonical: `/servicos/${service.slug}` },
    openGraph: { title, description: service.shortDescription, url: `/servicos/${service.slug}`, ...(service.image_url ? { images: [service.image_url] } : {}) },
  };
}

// Relaciona as categorias do portfólio com cada serviço para mostrar fotos.
const portfolioMatch: Record<string, string[]> = {
  "instalacao-de-ar-condicionado": ["instalacoes"],
  "venda-de-ar-condicionado": ["instalacoes"],
  "manutencao-preventiva": ["manutencoes"],
  "manutencao-corretiva-e-reparos": ["manutencoes"],
  "limpeza-e-higienizacao": ["higienizacoes"],
  "infraestrutura-para-ar-condicionado": ["infraestrutura"],
  "desinstalacao-e-reinstalacao": ["instalacoes"],
};

export default async function ServiceDetailPage({ params }: Props) {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug] ?? { benefits: [], faq: [] };
  const [schema, portfolio, others] = await Promise.all([
    getServiceSchema(service),
    getPublicPortfolioItems(),
    getServices(),
  ]);
  const photos = portfolio.filter((p) => portfolioMatch[service.slug]?.includes(p.category)).slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <JsonLd data={schema} />
      {detail.faq.length > 0 && <JsonLd data={faqSchema(detail.faq)} />}

      <section className="border-b border-ice-200 bg-ice-gradient pb-14 pt-10 sm:pb-20 sm:pt-14">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className={service.image_url ? "lg:col-span-7" : "lg:col-span-9"}>
            <Breadcrumbs items={[{ label: "Serviços", href: "/servicos" }, { label: service.name }]} />
            <span className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-mac-sky-500 shadow-soft">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-mac-navy-800 sm:text-5xl">
              {service.name} <span className="text-mac-sky-500">em Alfenas</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{service.shortDescription}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={whatsAppUrlForService(service.whatsappContext)}
                event="whatsapp_click"
                eventParams={{ location: "service_page", service: service.slug }}
                className={buttonClasses("whatsapp", "lg")}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar orçamento
              </TrackedLink>
              <a href="#contato" className={buttonClasses("secondary", "lg")}>Preencher formulário</a>
            </div>
          </div>
          {service.image_url && (
            <SmartImage src={service.image_url} alt={service.name} priority className="aspect-[4/3] rounded-3xl lg:col-span-5" />
          )}
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-mac-navy-800">Como funciona</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-600">
              {service.description.map((p) => <p key={p}>{p}</p>)}
            </div>
            {service.highlights.length > 0 && (
              <ul className="mt-8 space-y-3">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 font-medium text-mac-navy-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-mac-sky-500" strokeWidth={3} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {detail.benefits.length > 0 && (
            <div className="lg:col-span-5">
              <h2 className="text-xl font-extrabold text-mac-navy-800">Benefícios</h2>
              <ul className="mt-5 space-y-3">
                {detail.benefits.map((b) => (
                  <li key={b.title} className="rounded-2xl bg-ice-100 p-5">
                    <h3 className="font-bold text-mac-navy-800">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{b.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {photos.length > 0 && (
        <section className="bg-ice-100 py-16 sm:py-20">
          <Container>
            <h2 className="text-3xl font-extrabold text-mac-navy-800">Trabalhos relacionados</h2>
            <div className="mt-8">
              <GalleryGrid items={photos} showFilters={false} />
            </div>
          </Container>
        </section>
      )}

      {detail.faq.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-12">
            <h2 className="text-3xl font-extrabold text-mac-navy-800 lg:col-span-4">Dúvidas sobre {service.name.toLowerCase()}</h2>
            <div className="lg:col-span-8">
              <FaqAccordion items={detail.faq} />
            </div>
          </Container>
        </section>
      )}

      <QuoteSection initialService={service.slug} />

      <section className="bg-white py-16">
        <Container>
          <h2 className="text-xl font-extrabold text-mac-navy-800">Outros serviços</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.filter((o) => o.slug !== service.slug).map((o) => (
              <li key={o.slug}>
                <Link href={`/servicos/${o.slug}`} className="chip gap-1.5">
                  {o.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
