import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { MaintenanceBenefits } from "@/components/sections/MaintenanceBenefits";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { getServices } from "@/lib/services-content";
import { getServiceListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Serviços de ar-condicionado em Alfenas",
  description:
    "Venda, instalação, manutenção preventiva e corretiva, higienização, infraestrutura e laudo técnico de ar-condicionado em Alfenas e região.",
  alternates: { canonical: "/servicos" },
};

export const revalidate = 3600;

export default async function ServicosPage() {
  const [services, schema] = await Promise.all([getServices(), getServiceListSchema()]);
  return (
    <>
      <JsonLd data={schema} />
      <PageHeader
        crumbs={[{ label: "Serviços" }]}
        eyebrow="Serviços"
        title="Serviços de ar-condicionado em Alfenas e região"
        description="Do equipamento certo à manutenção contínua: atendemos casas, comércios e empresas."
      />
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </Container>
      </section>
      <MaintenanceBenefits />
      <QuoteSection />
    </>
  );
}
