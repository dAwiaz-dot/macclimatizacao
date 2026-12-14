import { AdminHeader } from "@/components/admin/AdminHeader";
import { getContent, defaultSettings } from "@/lib/site-content";
import { isAuthConfigured } from "@/lib/admin/env";
import { SettingsForm } from "./forms";

export default async function ConfiguracoesPage() {
  const settings = await getContent("settings", defaultSettings);
  return (
    <div className="max-w-3xl space-y-6">
      <AdminHeader title="Configurações gerais" description="Informações exibidas no rodapé, contato e avaliações." />
      <SettingsForm content={settings} />
      <section className="rounded-2xl border border-ice-200 bg-white p-6 text-sm text-slate-600">
        <h2 className="font-bold text-mac-navy-800">Usuários administrativos</h2>
        <p className="mt-2">
          O acesso é feito por um usuário único, definido nas variáveis de ambiente do servidor
          (ADMIN_USERNAME / ADMIN_PASSWORD). Para trocar a senha, altere essas variáveis na hospedagem —
          todas as sessões abertas continuam válidas por até 7 dias, ou troque também ADMIN_SESSION_SECRET para
          desconectar todos.
        </p>
        <p className="mt-2 text-xs text-slate-500">Login configurado: {isAuthConfigured ? "sim" : "não"}</p>
      </section>
    </div>
  );
}
