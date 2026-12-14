import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { getContent, defaultCampaign } from "@/lib/site-content";
import { CampaignForm } from "../configuracoes/forms";

export default async function CampanhasPage() {
  const campaign = await getContent("campaign", defaultCampaign);
  return (
    <div className="max-w-3xl space-y-6">
      <AdminHeader title="Banners e campanhas" description="Faixa promocional no topo de todas as páginas." />
      <CampaignForm content={campaign} />
      <p className="text-sm text-slate-500">
        A foto, o título e o subtítulo do banner principal ficam em{" "}
        <Link href="/admin/conteudo" className="font-semibold text-mac-sky-600 hover:underline">Conteúdo do site → Seção Início</Link>.
      </p>
    </div>
  );
}
