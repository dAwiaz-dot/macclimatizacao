import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { BtuCalculator } from "@/components/tools/BtuCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPublicProducts } from "@/lib/products";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Calculadora de BTUs: qual ar-condicionado comprar?",
  description:
    "Calcule a capacidade estimada de ar-condicionado (BTUs) para o seu ambiente considerando área, pessoas, sol e eletrônicos. Ferramenta gratuita da Mac Climatização.",
  alternates: { canonical: "/calculadora-de-btus" },
};

export const revalidate = 3600;

const faq = [
  { question: "Como o cálculo é feito?", answer: "Multiplicamos a área por um fator de insolação (600 a 800 BTU/h por m²), somamos 600 BTU/h por pessoa além da primeira e por equipamento eletrônico, e ajustamos pelo tipo de ambiente. O resultado é arredondado para a capacidade comercial acima." },
  { question: "O resultado é garantido?", answer: "Não. É uma estimativa simplificada. Isolamento, pé-direito, janelas, andar do imóvel e outros fatores podem mudar a capacidade ideal. A confirmação é feita pela equipe técnica." },
  { question: "E se o ambiente for muito grande?", answer: "Acima de 60.000 BTUs, ou em ambientes integrados e comerciais, o ideal é uma avaliação no local para definir a melhor solução." },
];

export default async function CalculadoraPage() {
  const products = (await getPublicProducts()).filter((p) => p.btus);
  return (
    <>
      <JsonLd data={faqSchema(faq)} />
      <PageHeader
        crumbs={[{ label: "Calculadora de BTUs" }]}
        eyebrow="Ferramenta gratuita"
        title="Calculadora de BTUs"
        description="Descubra a capacidade estimada de ar-condicionado para o seu ambiente em menos de um minuto."
      />
      <section className="bg-white py-12 sm:py-16">
        <Container>
          <BtuCalculator products={products} />
        </Container>
      </section>
      <section className="bg-ice-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2 className="text-3xl font-extrabold text-mac-navy-800 lg:col-span-4">Sobre o cálculo</h2>
          <div className="lg:col-span-8"><FaqAccordion items={faq} /></div>
        </Container>
      </section>
    </>
  );
}
