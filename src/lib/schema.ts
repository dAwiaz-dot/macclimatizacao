import { company, siteUrl } from "@/data/company";
import { getFaqItems } from "@/lib/faq";
import { getServices } from "@/lib/services-content";
import { getContent, defaultServiceArea } from "@/lib/site-content";
import type { Service } from "@/data/services";

async function getCities(): Promise<string[]> {
  const area = await getContent("serviceArea", defaultServiceArea);
  return area.citiesServed.length ? area.citiesServed : [...company.citiesServed];
}

export async function getLocalBusinessSchema() {
  const cities = await getCities();
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    description:
      "Venda, instalação, manutenção, higienização e reparo de ar-condicionado em Alfenas e região.",
    url: siteUrl,
    logo: `${siteUrl}/images/logo/mac-climatizacao-logo-full.png`,
    image: `${siteUrl}/images/og/mac-climatizacao-og.jpg`,
    telephone: `+${company.whatsappNumber}`,
    areaServed: cities.map((city) => ({ "@type": "City", name: city })),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      ...(company.address.zip ? { postalCode: company.address.zip } : {}),
      addressCountry: "BR",
    },
    sameAs: [company.instagramUrl, company.facebookUrl],
  };
}

export async function getServiceSchema(service: Service) {
  const cities = await getCities();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.shortDescription,
    url: `${siteUrl}/servicos/${service.slug}`,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: cities.map((city) => ({ "@type": "City", name: city })),
  };
}

export async function getServiceListSchema() {
  const services = await getServices();
  return Promise.all(services.map(getServiceSchema));
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export async function getFaqSchema() {
  return faqSchema(await getFaqItems());
}
