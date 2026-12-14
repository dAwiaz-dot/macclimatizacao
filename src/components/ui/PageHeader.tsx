import { Container } from "./Container";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Cabeçalho padrão das páginas internas (H1 + breadcrumbs). */
export function PageHeader({
  title,
  description,
  crumbs,
  eyebrow,
}: {
  title: string;
  description?: string;
  crumbs: Crumb[];
  eyebrow?: string;
}) {
  return (
    <section className="border-b border-ice-200 bg-ice-gradient pb-12 pt-10 sm:pb-16 sm:pt-14">
      <Container>
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.08] text-mac-navy-800 sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
        )}
      </Container>
    </section>
  );
}
