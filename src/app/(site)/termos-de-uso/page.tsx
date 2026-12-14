import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site da Mac Climatização.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermosDeUsoPage() {
  return (
    <>
    <PageHeader crumbs={[{ label: "Termos de uso" }]} title="Termos de uso" description="Última atualização: dezembro de 2026" />
    <div className="bg-white py-14 sm:py-20">
      <Container className="max-w-3xl">
        <section className="text-sm leading-relaxed text-slate-600">
          <h2 className="text-lg font-semibold text-mac-navy-800">Ferramentas do site</h2>
          <p className="mt-2">
            A calculadora de BTUs e o diagnóstico rápido oferecem apenas orientações estimativas e não substituem a avaliação técnica no local. Preços e disponibilidade de produtos estão sujeitos à confirmação no atendimento.
          </p>
        </section>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-semibold text-mac-navy-800">
              1. Sobre este site
            </h2>
            <p className="mt-2">
              Este site é mantido pela Mac Climatização com o objetivo de
              apresentar seus serviços de climatização e facilitar o contato
              de clientes em Alfenas e região.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-mac-navy-800">
              2. Orçamentos e informações
            </h2>
            <p className="mt-2">
              As informações sobre serviços apresentadas neste site têm
              caráter informativo. Valores, prazos e condições de cada
              serviço são confirmados diretamente com a equipe da MAC
              Climatização durante o atendimento.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-mac-navy-800">
              3. Uso do conteúdo
            </h2>
            <p className="mt-2">
              Os textos, imagens e identidade visual deste site pertencem à
              Mac Climatização e não devem ser reproduzidos sem autorização.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-mac-navy-800">
              4. Contato
            </h2>
            <p className="mt-2">
              Dúvidas sobre estes Termos de Uso podem ser esclarecidas pelo
              WhatsApp (35) 99957-4681.
            </p>
          </section>
        </div>
      </Container>
    </div>
    </>
  );
}
