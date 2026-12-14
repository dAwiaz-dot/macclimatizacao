import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuickDiagnosis } from "@/components/sections/QuickDiagnosis";
import { getContent, defaultQuickDiagnosisHeader } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Diagnóstico rápido do ar-condicionado",
  description:
    "Ar-condicionado não gela, pinga, faz barulho ou está com mau cheiro? Conte o que acontece e fale com a Mac Climatização pelo WhatsApp.",
  alternates: { canonical: "/diagnostico" },
};

export const revalidate = 3600;

export default async function DiagnosticoPage() {
  const header = await getContent("quickDiagnosisHeader", defaultQuickDiagnosisHeader);
  return (
    <>
      <PageHeader crumbs={[{ label: "Diagnóstico rápido" }]} eyebrow={header.eyebrow} title={header.title} description={header.description} />
      <QuickDiagnosis asPage />
    </>
  );
}
