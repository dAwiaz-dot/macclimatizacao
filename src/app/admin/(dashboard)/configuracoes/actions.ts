"use server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { revalidatePath } from "next/cache";
import { updateContent } from "@/lib/site-content";

export type SettingsState = { error?: string; success?: boolean };

const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const lines = (fd: FormData, k: string) => s(fd, k, 2000).split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 30);

function refresh() {
  revalidatePath("/", "layout");
}

export async function updateCampaignAction(_p: SettingsState, fd: FormData): Promise<SettingsState> {
  await requireAdmin();
  const active = fd.get("active") === "on";
  const text = s(fd, "text", 160);
  if (active && !text) return { error: "Escreva o texto da campanha para ativá-la." };
  await updateContent("campaign", { active, text, ctaLabel: s(fd, "ctaLabel", 40), whatsappMessage: s(fd, "whatsappMessage", 400) });
  refresh();
  return { success: true };
}

const urlOk = (v: string) => !v || /^https:\/\/[^\s]+$/.test(v);

export async function updateSettingsAction(_p: SettingsState, fd: FormData): Promise<SettingsState> {
  await requireAdmin();
  const googleReviewsUrl = s(fd, "googleReviewsUrl", 300);
  if (!urlOk(googleReviewsUrl)) return { error: "O link do Google precisa começar com https://" };
  const { getContent, defaultSettings } = await import("@/lib/site-content");
  const current = await getContent("settings", defaultSettings);
  await updateContent("settings", { ...current, businessHours: lines(fd, "businessHours"), googleReviewsUrl });
  refresh();
  return { success: true };
}

export async function updateSeoAction(_p: SettingsState, fd: FormData): Promise<SettingsState> {
  await requireAdmin();
  const gaId = s(fd, "gaId", 30).toUpperCase();
  const gtmId = s(fd, "gtmId", 30).toUpperCase();
  const metaPixelId = s(fd, "metaPixelId", 30);
  const googleSiteVerification = s(fd, "googleSiteVerification", 100);
  if (gaId && !/^G-[A-Z0-9]+$/.test(gaId)) return { error: "ID do GA4 inválido (formato G-XXXXXXX)." };
  if (gtmId && !/^GTM-[A-Z0-9]+$/.test(gtmId)) return { error: "ID do Tag Manager inválido (formato GTM-XXXXXXX)." };
  if (metaPixelId && !/^\d+$/.test(metaPixelId)) return { error: "O ID do Meta Pixel tem só números." };
  if (googleSiteVerification && !/^[A-Za-z0-9_-]+$/.test(googleSiteVerification)) return { error: "Código do Search Console inválido: cole só o valor de content=\"...\"." };
  const homeTitle = s(fd, "homeTitle", 70);
  const homeDescription = s(fd, "homeDescription", 170);
  if (!homeTitle || !homeDescription) return { error: "Preencha título e descrição da página inicial." };

  const { getContent, defaultSettings } = await import("@/lib/site-content");
  const current = await getContent("settings", defaultSettings);
  await updateContent("settings", { ...current, gaId, gtmId, metaPixelId, googleSiteVerification });
  await updateContent("seo", {
    homeTitle,
    homeDescription,
    productsDescription: s(fd, "productsDescription", 170),
    portfolioDescription: s(fd, "portfolioDescription", 170),
  });
  refresh();
  return { success: true };
}
