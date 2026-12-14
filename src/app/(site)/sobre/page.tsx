import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ResidentialCommercial } from "@/components/sections/ResidentialCommercial";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça a Mac Climatização: venda, instalação, manutenção e higienização de ar-condicionado para casas, comércios e empresas em Alfenas e região.",
  alternates: { canonical: "/sobre" },
};

export const revalidate = 3600;

export default function SobrePage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Sobre nós" }]} eyebrow="Sobre nós" title="Mac Climatização" description="Climatização residencial e comercial em Alfenas e região." />
      <About withLink={false} />
      <WhyChooseUs />
      <ProcessTimeline />
      <ResidentialCommercial />
      <ServiceArea />
      <div className="pt-16 sm:pt-20"><FinalCTA /></div>
    </>
  );
}
