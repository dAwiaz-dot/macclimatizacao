import Link from "next/link";
import { ArrowRight, Calculator, Stethoscope } from "lucide-react";
import { Container } from "@/components/ui/Container";

const tools = [
  {
    href: "/calculadora-de-btus",
    icon: Calculator,
    title: "Calculadora de BTUs",
    text: "Descubra a capacidade estimada para o seu ambiente e veja os modelos compatíveis.",
    cta: "Calcular agora",
  },
  {
    href: "/diagnostico",
    icon: Stethoscope,
    title: "Diagnóstico rápido",
    text: "Seu ar não gela, pinga ou faz barulho? Conte o que está acontecendo e fale com a equipe.",
    cta: "Começar diagnóstico",
  },
];

export function ToolsHighlight() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <Container className="grid gap-5 md:grid-cols-2">
        {tools.map(({ icon: Icon, ...t }) => (
          <Link
            key={t.href}
            href={t.href}
            className="group relative overflow-hidden rounded-3xl bg-mac-navy-800 p-8 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-mac-sky-500/20 blur-2xl transition-opacity group-hover:opacity-80" />
            <Icon className="relative h-8 w-8 text-frost" aria-hidden="true" />
            <h2 className="relative mt-6 text-2xl font-extrabold">{t.title}</h2>
            <p className="relative mt-3 max-w-sm leading-relaxed text-mac-navy-100">{t.text}</p>
            <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-frost-300">
              {t.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </Container>
    </section>
  );
}
