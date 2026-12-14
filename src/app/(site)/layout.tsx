import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CampaignBar } from "@/components/layout/CampaignBar";
import { WhatsAppFloatButton } from "@/components/layout/WhatsAppFloatButton";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { JsonLd } from "@/components/ui/JsonLd";
import { getLocalBusinessSchema } from "@/lib/schema";

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="has-bottom-bar">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:shadow-lift"
      >
        Pular para o conteúdo
      </a>
      <JsonLd data={await getLocalBusinessSchema()} />
      <AnalyticsScripts />
      <CampaignBar />
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <WhatsAppFloatButton />
      <MobileBottomBar />
    </div>
  );
}
