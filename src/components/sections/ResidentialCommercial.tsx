import { Home, Building2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { whatsAppUrlForService } from "@/lib/whatsapp";
import { getContent, defaultResidentialCommercial } from "@/lib/site-content";

export async function ResidentialCommercial() {
  const content = await getContent("residentialCommercial", defaultResidentialCommercial);
  const items = [
    { ...content.residential, icon: Home, context: "atendimento residencial" },
    { ...content.commercial, icon: Building2, context: "atendimento comercial" },
  ];

  return (
    <section className="bg-ice-100 py-20 sm:py-24">
      <Container className="grid gap-5 lg:grid-cols-2">
        {items.map(({ icon: Icon, ...item }) => (
          <div key={item.title} className="card flex flex-col p-8 sm:p-10">
            <Icon className="h-7 w-7 text-mac-sky-500" aria-hidden="true" />
            <h2 className="mt-6 text-2xl font-extrabold text-mac-navy-800">{item.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed text-slate-600">{item.description}</p>
            <TrackedLink
              href={whatsAppUrlForService(item.context)}
              event="whatsapp_click"
              eventParams={{ location: "residential_commercial", type: item.context }}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700"
            >
              {item.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        ))}
      </Container>
    </section>
  );
}
