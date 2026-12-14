import type { Metadata } from "next";
import { Instagram, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { company } from "@/data/company";
import { getServices } from "@/lib/services-content";
import { phoneHref, whatsAppUrlFor } from "@/lib/whatsapp";
import { getContent, defaultContactPage, defaultServiceArea, defaultSettings } from "@/lib/site-content";
import type { AnalyticsEventName } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Contato e orçamento",
  description:
    "Fale com a Mac Climatização pelo WhatsApp (35) 99957-4681 ou peça seu orçamento de ar-condicionado em Alfenas e região pelo formulário.",
  alternates: { canonical: "/contato" },
};

export const revalidate = 3600;

export default async function ContatoPage() {
  const [page, services, area, settings] = await Promise.all([
    getContent("contactPage", defaultContactPage),
    getServices(),
    getContent("serviceArea", defaultServiceArea),
    getContent("settings", defaultSettings),
  ]);

  const channels: { icon: typeof Phone | typeof WhatsAppIcon; label: string; value: string; href: string; event: AnalyticsEventName; green?: boolean }[] = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: company.whatsappDisplay, href: whatsAppUrlFor("contact"), event: "whatsapp_click", green: true },
    { icon: Phone, label: "Telefone", value: company.phoneDisplay, href: phoneHref, event: "phone_click" },
    { icon: Instagram, label: "Instagram", value: company.instagramHandle, href: company.instagramUrl, event: "instagram_click" },
    { icon: MapPin, label: "Endereço", value: `${company.address.street} – ${company.address.neighborhood}, ${company.address.city}/${company.address.state}`, href: company.googleMapsUrl, event: "map_open" },
  ];

  return (
    <>
      <PageHeader crumbs={[{ label: "Contato" }]} eyebrow={page.eyebrow} title={page.title} description={page.description} />
      <section className="bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            {channels.map(({ icon: Icon, ...c }) => (
              <TrackedLink key={c.label} href={c.href} event={c.event} eventParams={{ location: "contact_page" }} className="card flex items-start gap-4 p-5 transition-colors hover:border-mac-sky-300">
                <span className={c.green ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-whatsapp/10 text-whatsapp-700" : "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mac-sky-50 text-mac-sky-500"}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-slate-500">{c.label}</span>
                  <span className="block font-semibold text-mac-navy-800">{c.value}</span>
                </span>
              </TrackedLink>
            ))}
            {settings.businessHours.length > 0 && (
              <div className="card p-5">
                <p className="text-sm text-slate-500">Horário de atendimento</p>
                {settings.businessHours.map((h) => <p key={h} className="font-semibold text-mac-navy-800">{h}</p>)}
              </div>
            )}
          </div>
          <div className="lg:col-span-8">
            <QuoteForm services={services.map((s) => ({ slug: s.slug, name: s.name }))} cities={area.citiesServed} />
          </div>
        </Container>
      </section>
      <ServiceArea />
    </>
  );
}
