import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClasses } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsAppUrlDefault } from "@/lib/whatsapp";
import { getContent, defaultProcessTimeline } from "@/lib/site-content";

export async function ProcessTimeline() {
  const content = await getContent("processTimeline", defaultProcessTimeline);
  if (content.steps.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.steps.map((step, index) => (
            <li key={step} className="relative rounded-2xl border border-ice-200 p-6">
              <span className="font-display text-sm font-extrabold text-mac-sky-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 font-semibold text-mac-navy-800">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <TrackedLink
            href={whatsAppUrlDefault()}
            event="whatsapp_click"
            eventParams={{ location: "process" }}
            className={buttonClasses("whatsapp", "lg")}
          >
            <WhatsAppIcon className="h-5 w-5" />
            {content.ctaLabel}
          </TrackedLink>
        </div>
      </Container>
    </section>
  );
}
