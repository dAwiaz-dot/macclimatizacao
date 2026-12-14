import { company } from "@/data/company";

// Número oficial único: (35) 99957-4681 → 5535999574681.
export const WHATSAPP_NUMBER = "5535999574681";

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber ?? WHATSAPP_NUMBER}?text=${encoded}`;
}

const intro = "Olá! Encontrei a Mac Climatização pelo site";

// Mensagens específicas por origem do contato.
export const whatsappMessages = {
  default: `${intro} e gostaria de solicitar um orçamento.`,
  header: `${intro} e gostaria de solicitar um orçamento.`,
  hero: `${intro} e gostaria de solicitar um orçamento.`,
  floating: `${intro} e gostaria de tirar uma dúvida.`,
  footer: `${intro} e gostaria de falar com a equipe.`,
  contact: `${intro} (página de contato) e gostaria de falar com a equipe.`,
  bottomBar: `${intro} e gostaria de solicitar um orçamento.`,
  products: `${intro} e gostaria de saber quais equipamentos estão disponíveis.`,
  portfolio: `${intro}, vi os trabalhos realizados e gostaria de um orçamento.`,
} as const;

export function whatsAppUrlFor(origin: keyof typeof whatsappMessages): string {
  return buildWhatsAppUrl(whatsappMessages[origin]);
}

export function whatsAppUrlForService(serviceContext: string): string {
  return buildWhatsAppUrl(`${intro} e gostaria de solicitar um orçamento para ${serviceContext}.`);
}

export function whatsAppUrlForProduct(product: { name: string; brand?: string; model?: string }): string {
  const parts = [product.name, product.brand, product.model ? `modelo ${product.model}` : ""]
    .filter(Boolean)
    .join(" — ");
  return buildWhatsAppUrl(`${intro} e gostaria de um orçamento do produto: ${parts}.`);
}

export function whatsAppUrlDefault(): string {
  return whatsAppUrlFor("default");
}

export const defaultWhatsAppMessage = whatsappMessages.default;

export const phoneHref = `tel:+${company.whatsappNumber}`;
