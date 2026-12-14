import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Mac Climatização trata os dados pessoais enviados pelo site, conforme a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

const sections = [
  {
    title: "1. Quem somos",
    body: "Mac Climatização, Avenida Henrique Munhoz Garcia, 374 – Morada do Sol, Alfenas/MG, responsável (controladora) pelos dados pessoais tratados neste site, nos termos da Lei nº 13.709/2018 (LGPD).",
  },
  {
    title: "2. Quais dados coletamos",
    body: "Somente o necessário para responder ao seu pedido: nome, telefone, cidade, serviço desejado, informações do equipamento e a descrição que você escrever no formulário de orçamento. A calculadora de BTUs e o diagnóstico rápido não gravam dados: eles apenas montam uma mensagem que você decide enviar pelo WhatsApp.",
  },
  {
    title: "3. Para que usamos",
    body: "Para entrar em contato, elaborar e acompanhar o orçamento e o atendimento solicitado. A base legal é o seu consentimento, dado ao marcar a caixa de autorização no formulário, e os procedimentos preliminares a um contrato que você solicitou.",
  },
  {
    title: "4. Onde ficam e quem acessa",
    body: "Os pedidos ficam armazenados em servidor protegido e só podem ser acessados pela equipe da Mac Climatização, por meio de área administrativa com login. Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais. Ao continuar pelo WhatsApp, a conversa também passa a seguir as regras do WhatsApp/Meta.",
  },
  {
    title: "5. Por quanto tempo",
    body: "Mantemos os dados pelo tempo necessário para o atendimento e eventuais obrigações legais. Você pode pedir a exclusão a qualquer momento.",
  },
  {
    title: "6. Cookies e medição",
    body: "Ferramentas de medição (como Google Analytics, Google Tag Manager e Meta Pixel), quando ativadas, só são carregadas depois que você aceita no aviso de cookies. Elas ajudam a entender o uso do site e o desempenho de campanhas. Você pode recusar sem prejuízo de usar o site; para mudar a escolha, limpe os dados do site no navegador.",
  },
  {
    title: "7. Seus direitos",
    body: "Você pode solicitar confirmação de tratamento, acesso, correção, exclusão dos dados e revogação do consentimento. Basta falar com a gente pelo WhatsApp (35) 99957-4681.",
  },
];

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Política de privacidade" }]} title="Política de privacidade" description="Última atualização: dezembro de 2026" />
      <section className="bg-white py-14 sm:py-20">
        <Container className="max-w-3xl space-y-8 leading-relaxed text-slate-600">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-extrabold text-mac-navy-800">{s.title}</h2>
              <p className="mt-2">{s.body}</p>
            </section>
          ))}
        </Container>
      </section>
    </>
  );
}
