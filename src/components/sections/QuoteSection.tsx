import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "./QuoteForm";
import { getServices } from "@/lib/services-content";
import { getContent, defaultServiceArea } from "@/lib/site-content";

export async function QuoteSection({ initialService }: { initialService?: string }) {
  const [services, area] = await Promise.all([getServices(), getContent("serviceArea", defaultServiceArea)]);
  return (
    <section id="contato" className="bg-ice-100 py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Orçamento"
            title="Peça seu orçamento em 4 passos"
            description="Responda rapidinho e continue a conversa pelo WhatsApp, com tudo já explicado."
          />
        </div>
        <div className="lg:col-span-8">
          <QuoteForm
            services={services.map((s) => ({ slug: s.slug, name: s.name }))}
            cities={area.citiesServed}
            initialService={initialService}
          />
        </div>
      </Container>
    </section>
  );
}
