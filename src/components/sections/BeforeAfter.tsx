import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { getContent, defaultBeforeAfterHeader } from "@/lib/site-content";
import { getBeforeAfterItems } from "@/lib/before-after";

/** Só aparece quando existe ao menos um par de fotos cadastrado. */
export async function BeforeAfter({ limit = 2 }: { limit?: number }) {
  const [header, all] = await Promise.all([
    getContent("beforeAfterHeader", defaultBeforeAfterHeader),
    getBeforeAfterItems(),
  ]);
  const items = all.filter((i) => i.before_image_url && i.after_image_url).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={header.eyebrow} title={header.title} description={header.description} />
        <div className={items.length > 1 ? "mt-12 grid gap-8 lg:grid-cols-2" : "mx-auto mt-12 max-w-4xl"}>
          {items.map((item) => (
            <figure key={item.id}>
              <BeforeAfterSlider
                beforeLabel={`${item.title} — antes`}
                afterLabel={`${item.title} — depois`}
                beforeImageUrl={item.before_image_url}
                afterImageUrl={item.after_image_url}
              />
              <figcaption className="mt-3 text-sm font-semibold text-mac-navy-700">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
