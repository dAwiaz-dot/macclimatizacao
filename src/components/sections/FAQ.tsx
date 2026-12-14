import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFaqItems } from "@/lib/faq";
import { FaqAccordion } from "./FaqAccordion";

export async function FAQ() {
  const items = await getFaqItems();
  if (items.length === 0) return null;

  return (
    <section id="duvidas" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas que recebemos com frequência" />
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion items={items} />
        </div>
      </Container>
    </section>
  );
}
