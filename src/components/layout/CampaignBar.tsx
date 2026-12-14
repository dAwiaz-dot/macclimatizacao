import { ArrowRight } from "lucide-react";
import { getContent, defaultCampaign } from "@/lib/site-content";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

/** Faixa de campanha promocional, ligada/desligada pelo painel. */
export async function CampaignBar() {
  const campaign = await getContent("campaign", defaultCampaign);
  if (!campaign.active || !campaign.text.trim()) return null;

  return (
    <div className="bg-mac-navy-800 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2.5 text-center text-sm">
        <span className="font-medium">{campaign.text}</span>
        <a
          href={buildWhatsAppUrl(campaign.whatsappMessage || defaultWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-frost-300 hover:text-white"
        >
          {campaign.ctaLabel || "Saiba mais"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
