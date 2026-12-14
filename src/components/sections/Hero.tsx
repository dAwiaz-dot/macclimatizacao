import { Check } from "lucide-react";
import Image from "next/image";
import { getContent, defaultHero } from "@/lib/site-content";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { whatsAppUrlFor } from "@/lib/whatsapp";
import Link from "next/link";

export async function Hero() {
  const content = await getContent("hero", defaultHero);

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-mac-navy-800">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="animate-fade-up lg:col-span-6">
          {content.badge && (
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-frost-300">
              <span className="h-1.5 w-1.5 rounded-full bg-frost" aria-hidden="true" />
              {content.badge}
            </p>
          )}
          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] text-white sm:text-6xl lg:text-[4.1rem]">
            {content.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mac-navy-100">
            {content.subtitle}
          </p>

          <div className="mt-9 flex flex-col flex-wrap gap-3 sm:flex-row">
            <TrackedLink
              href={whatsAppUrlFor("hero")}
              event="whatsapp_click"
              eventParams={{ location: "hero" }}
              className={buttonClasses("whatsapp", "lg", "whitespace-nowrap")}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Solicitar orçamento pelo WhatsApp
            </TrackedLink>
            <Link href="/servicos" className={buttonClasses("outlineLight", "lg", "whitespace-nowrap")}>
              Conhecer nossos serviços
            </Link>
          </div>

          {content.differentials.length > 0 && (
            <ul className="mt-10 grid gap-x-6 gap-y-3 border-t border-white/10 pt-8 sm:grid-cols-2">
              {content.differentials.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-mac-navy-100">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-frost/15 text-frost-300">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {content.image_url && (
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10 lg:aspect-[5/6]">
              <Image
                src={content.image_url}
                alt="Técnico da área de climatização trabalhando em um ar-condicionado"
                fill
                priority
                quality={70}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mac-navy-900/50 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
