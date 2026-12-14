import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { company } from "@/data/company";
import { phoneHref, whatsAppUrlDefault } from "@/lib/whatsapp";
import { getContent, defaultFinalCta } from "@/lib/site-content";

export async function FinalCTA() {
  const content = await getContent("finalCta", defaultFinalCta);
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-mac-navy-800 px-6 py-14 sm:px-14 sm:py-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mac-sky-500/25 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl">{content.title}</h2>
            <p className="mt-4 text-lg text-mac-navy-100">{content.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={whatsAppUrlDefault()}
                event="whatsapp_click"
                eventParams={{ location: "final_cta" }}
                className={buttonClasses("whatsapp", "lg")}
              >
                <WhatsAppIcon className="h-5 w-5" />
                {content.ctaLabel}
              </TrackedLink>
              <TrackedLink
                href={phoneHref}
                event="phone_click"
                eventParams={{ location: "final_cta" }}
                className={buttonClasses("outlineLight", "lg")}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {company.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
