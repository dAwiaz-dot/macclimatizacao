import { AdminHeader } from "@/components/admin/AdminHeader";
import { getContent, defaultSeo, defaultSettings } from "@/lib/site-content";
import { siteUrl } from "@/data/company";
import { SeoForm } from "../configuracoes/forms";

export default async function SeoPage() {
  const [seo, settings] = await Promise.all([getContent("seo", defaultSeo), getContent("settings", defaultSettings)]);
  return (
    <div className="max-w-3xl">
      <AdminHeader title="SEO e rastreamento" description={`Sitemap: ${siteUrl}/sitemap.xml · Páginas de serviço e produto já têm título, descrição e dados estruturados próprios.`} />
      <SeoForm seo={seo} settings={settings} />
    </div>
  );
}
