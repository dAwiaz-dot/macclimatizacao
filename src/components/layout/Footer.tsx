import Link from "next/link";
import { Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { company } from "@/data/company";
import { getServices } from "@/lib/services-content";
import { phoneHref, whatsAppUrlFor } from "@/lib/whatsapp";
import {
  getContent,
  defaultFooter,
  defaultBranding,
  defaultSettings,
} from "@/lib/site-content";

const quickLinks = [
  { href: "/produtos", label: "Produtos" },
  { href: "/calculadora-de-btus", label: "Calculadora de BTUs" },
  { href: "/diagnostico", label: "Diagnóstico rápido" },
  { href: "/trabalhos-realizados", label: "Trabalhos realizados" },
  { href: "/sobre", label: "Sobre nós" },
  { href: "/contato", label: "Contato e orçamento" },
];

export async function Footer() {
  const year = new Date().getFullYear();
  const [footer, branding, settings, services] = await Promise.all([
    getContent("footer", defaultFooter),
    getContent("branding", defaultBranding),
    getContent("settings", defaultSettings),
    getServices(),
  ]);
  const mapsQuery = encodeURIComponent(
    `${company.address.street}, ${company.address.neighborhood}, ${company.address.city} - ${company.address.state}`
  );

  return (
    <footer className="bg-mac-navy-800 text-mac-navy-100">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="inline-flex rounded-xl bg-white px-3 py-2">
            <Logo src={branding.logo_url} className="h-10 sm:h-10" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mac-navy-200">
            {footer.description}
          </p>
          <div className="mt-6 flex gap-2">
            <TrackedLink
              href={company.instagramUrl}
              event="instagram_click"
              eventParams={{ location: "footer" }}
              aria-label={`Instagram ${company.instagramHandle}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 hover:border-white/30 hover:text-white"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <TrackedLink
              href={company.facebookUrl}
              event="facebook_click"
              eventParams={{ location: "footer" }}
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 hover:border-white/30 hover:text-white"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Serviços</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicos/${service.slug}`} className="hover:text-white">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Links rápidos</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Atendimento</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <TrackedLink
                href={whatsAppUrlFor("footer")}
                event="whatsapp_click"
                eventParams={{ location: "footer" }}
                className="flex items-start gap-3 hover:text-white"
              >
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
                <span>
                  WhatsApp
                  <br />
                  <strong className="text-white">{company.whatsappDisplay}</strong>
                </span>
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={phoneHref}
                event="phone_click"
                eventParams={{ location: "footer" }}
                className="flex items-start gap-3 hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Telefone
                  <br />
                  <strong className="text-white">{company.phoneDisplay}</strong>
                </span>
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                event="map_open"
                eventParams={{ location: "footer" }}
                className="flex items-start gap-3 hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {company.address.street} – {company.address.neighborhood}
                  <br />
                  {company.address.city}/{company.address.state}
                </span>
              </TrackedLink>
            </li>
            {settings.businessHours.length > 0 && (
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {settings.businessHours.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-mac-navy-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} MAC Climatização · Alfenas/MG</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/politica-de-privacidade" className="hover:text-white">
              Política de privacidade
            </Link>
            <Link href="/termos-de-uso" className="hover:text-white">
              Termos de uso
            </Link>
            <Link href="/admin/login" rel="nofollow" className="hover:text-white">
              Área restrita
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
