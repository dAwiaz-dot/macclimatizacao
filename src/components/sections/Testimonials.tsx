import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClasses } from "@/components/ui/Button";
import { getPublicTestimonials } from "@/lib/testimonials";
import { getContent, defaultSettings } from "@/lib/site-content";

/**
 * Depoimentos reais cadastrados no painel. Sem depoimentos, a seção não
 * aparece (nenhuma nota ou avaliação é inventada).
 */
export async function Testimonials() {
  const [testimonials, settings] = await Promise.all([
    getPublicTestimonials(),
    getContent("settings", defaultSettings),
  ]);
  if (testimonials.length === 0) return null;

  return (
    <section id="avaliacoes" className="bg-ice-100 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Avaliações" title="O que dizem nossos clientes" />
          {settings.googleReviewsUrl && (
            <a href={settings.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "md", "shrink-0")}>
              Ver avaliações no Google
            </a>
          )}
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.id} className="card flex flex-col p-6">
              <div className="flex gap-0.5 text-amber-400" aria-label={`${t.rating} de 5 estrelas`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={i < t.rating ? "h-4 w-4 fill-current" : "h-4 w-4 text-ice-200"} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">“{t.comment}”</blockquote>
              <figcaption className="mt-5 border-t border-ice-100 pt-4">
                <p className="text-sm font-bold text-mac-navy-800">{t.name}</p>
                {t.source === "google" && <p className="text-xs text-slate-500">Avaliação do Google</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
