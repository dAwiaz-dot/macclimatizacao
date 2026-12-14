import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { whatsAppUrlForService } from "@/lib/whatsapp";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group card flex flex-col overflow-hidden transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift">
      {service.image_url ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-ice-100">
          <Image
            src={service.image_url}
            alt={service.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mac-sky-50 text-mac-sky-500">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-lg font-bold text-mac-navy-800">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.shortDescription}</p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-ice-100 pt-5">
          <Link
            href={`/servicos/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-mac-navy-800 hover:text-mac-sky-600"
            aria-label={`Saiba mais sobre ${service.name}`}
          >
            Saiba mais
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <TrackedLink
            href={whatsAppUrlForService(service.whatsappContext)}
            event="whatsapp_click"
            eventParams={{ location: "service_card", service: service.slug }}
            className="text-sm font-semibold text-whatsapp-700 hover:text-whatsapp-600"
            aria-label={`Solicitar orçamento de ${service.name} pelo WhatsApp`}
          >
            Solicitar orçamento
          </TrackedLink>
        </div>
      </div>
    </article>
  );
}
