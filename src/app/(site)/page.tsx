import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { ToolsHighlight } from "@/components/sections/ToolsHighlight";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ResidentialCommercial } from "@/components/sections/ResidentialCommercial";
import { Testimonials } from "@/components/sections/Testimonials";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FAQ } from "@/components/sections/FAQ";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { getFaqSchema } from "@/lib/schema";

// Conteúdo vem do painel; revalidatePath atualiza na hora ao salvar.
export const revalidate = 3600;

export default async function HomePage() {
  const faqSchema = await getFaqSchema();
  return (
    <>
      {faqSchema.mainEntity.length > 0 && <JsonLd data={faqSchema} />}
      <Hero />
      <TrustBar />
      <Services limit={6} />
      <FeaturedProducts />
      <ToolsHighlight />
      <WhyChooseUs />
      <Gallery />
      <BeforeAfter />
      <About />
      <ProcessTimeline />
      <ResidentialCommercial />
      <Testimonials />
      <FAQ />
      <QuoteSection />
      <ServiceArea />
      <FinalCTA />
    </>
  );
}
