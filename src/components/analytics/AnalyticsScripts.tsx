import { getContent, defaultSettings } from "@/lib/site-content";
import { CookieConsent } from "./CookieConsent";

/**
 * IDs públicos de rastreamento (GA4, GTM, Meta Pixel) vêm do painel
 * (Configurações) ou das variáveis NEXT_PUBLIC_*. Nenhum script de terceiros
 * é carregado antes do visitante aceitar os cookies.
 */
export async function AnalyticsScripts() {
  const settings = await getContent("settings", defaultSettings);
  const clean = (v: string, re: RegExp) => (re.test(v.trim()) ? v.trim() : "");
  return (
    <CookieConsent
      gaId={clean(settings.gaId || process.env.NEXT_PUBLIC_GA_ID || "", /^G-[A-Z0-9]+$/)}
      gtmId={clean(settings.gtmId || process.env.NEXT_PUBLIC_GTM_ID || "", /^GTM-[A-Z0-9]+$/)}
      pixelId={clean(settings.metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || "", /^\d+$/)}
    />
  );
}
