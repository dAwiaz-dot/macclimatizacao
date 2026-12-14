import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServices } from "@/lib/services-content";
import { ServiceCard } from "./ServiceCard";

export async function Services({ limit }: { limit?: number }) {
  const all = await getServices();
  const services = limit ? all.slice(0, limit) : all;

  return (
    <section id="servicos" className="bg-ice-100 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Serviços"
            title="Tudo para o seu ar-condicionado, do projeto à manutenção"
            description="Venda, instalação, manutenção, higienização e infraestrutura para casas, comércios e empresas."
          />
          {limit && all.length > limit && (
            <Link href="/servicos" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700">
              Ver todos os serviços
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
