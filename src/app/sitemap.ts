import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";
import { services } from "@/data/services";
import { getPublicProducts } from "@/lib/products";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: [string, number][] = [
    ["", 1],
    ["/servicos", 0.9],
    ["/produtos", 0.9],
    ["/calculadora-de-btus", 0.8],
    ["/diagnostico", 0.7],
    ["/trabalhos-realizados", 0.7],
    ["/sobre", 0.6],
    ["/contato", 0.8],
    ["/politica-de-privacidade", 0.2],
    ["/termos-de-uso", 0.2],
  ];
  const products = await getPublicProducts();
  return [
    ...staticRoutes.map(([route, priority]) => ({ url: `${siteUrl}${route}`, lastModified: now, changeFrequency: "monthly" as const, priority })),
    ...services.map((s) => ({ url: `${siteUrl}/servicos/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${siteUrl}/produtos/${p.slug}`, lastModified: new Date(p.updated_at ?? p.created_at), changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
