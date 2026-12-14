// Camada de rastreamento de eventos (GA4 / GTM / Meta Pixel). Os scripts só
// são carregados depois do consentimento de cookies (ver CookieConsent).
//
// Importante: "whatsapp_click" é só o clique no botão. Contato efetivamente
// recebido é medido no painel (Solicitações de orçamento) pelo evento
// "generate_lead", disparado quando o formulário é gravado no servidor.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "whatsapp_click"
  | "instagram_click"
  | "facebook_click"
  | "phone_click"
  | "quote_request"
  | "service_view"
  | "product_view"
  | "map_open"
  | "form_submit"
  | "generate_lead"
  | "btu_calculator_use"
  | "quick_diagnosis_use";

export function trackEvent(
  name: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", name, params);
  }
}
