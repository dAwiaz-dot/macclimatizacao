import { Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SmartImage } from "@/components/ui/SmartImage";
import { getContent, defaultAbout } from "@/lib/site-content";

export async function About({ withLink = true }: { withLink?: boolean }) {
  const content = await getContent("about", defaultAbout);

  return (
    <section id="sobre" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        {content.image_url && (
          <SmartImage
            src={content.image_url}
            alt="Profissional de climatização em atendimento"
            className="order-2 aspect-[4/3] w-full rounded-3xl lg:order-1"
          />
        )}

        <div className="order-1 lg:order-2">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-mac-sky-500" />
            {content.badge}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-[1.1] text-mac-navy-800 sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{content.description}</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {content.values.map((value) => (
              <li key={value} className="flex items-center gap-2.5 text-sm font-medium text-mac-navy-700">
                <Check className="h-4 w-4 shrink-0 text-mac-sky-500" strokeWidth={3} aria-hidden="true" />
                {value}
              </li>
            ))}
          </ul>
          {withLink && (
            <Link href="/sobre" className="mt-8 inline-flex text-sm font-semibold text-mac-sky-600 hover:text-mac-sky-700">
              Conheça a Mac Climatização →
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
