import { MapPin, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClasses } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { company } from "@/data/company";
import { getContent, defaultServiceArea } from "@/lib/site-content";

export async function ServiceArea() {
  const content = await getContent("serviceArea", defaultServiceArea);
  const address = `${company.address.street} – ${company.address.neighborhood}, ${company.city}/${company.state}`;
  const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${company.address.street}, ${company.address.neighborhood}, ${company.city} - ${company.state}`
  )}&output=embed`;

  return (
    <section className="bg-ice-100 py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading eyebrow={content.eyebrow} title={content.title} />
          <p className="mt-5 leading-relaxed text-slate-600">
            Estamos na {address}. Informe sua cidade no contato para confirmarmos o atendimento no seu endereço.
          </p>
          {content.citiesServed.length > 0 && (
            <>
              <h3 className="mt-8 text-sm font-bold text-mac-navy-800">Cidades atendidas</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {content.citiesServed.map((city) => (
                  <li key={city} className="flex items-center gap-1.5 rounded-full border border-ice-200 bg-white px-3.5 py-1.5 text-sm font-medium text-mac-navy-700">
                    <MapPin className="h-3.5 w-3.5 text-mac-sky-500" aria-hidden="true" />
                    {city}
                  </li>
                ))}
              </ul>
            </>
          )}
          <TrackedLink
            href={company.googleMapsUrl}
            event="map_open"
            eventParams={{ location: "service_area" }}
            className={buttonClasses("secondary", "md", "mt-8")}
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Abrir no Google Maps
          </TrackedLink>
        </div>
        <div className="overflow-hidden rounded-2xl border border-ice-200 bg-white">
          <iframe
            title="Mapa com a localização da Mac Climatização em Alfenas, MG"
            src={mapEmbedSrc}
            className="h-80 w-full sm:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
}
