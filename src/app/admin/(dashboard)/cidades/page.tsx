import { AdminHeader } from "@/components/admin/AdminHeader";
import { getContent, defaultServiceArea } from "@/lib/site-content";
import { ServiceAreaForm } from "../conteudo/ContentForms";

export default async function CidadesPage() {
  const area = await getContent("serviceArea", defaultServiceArea);
  return (
    <div className="max-w-3xl">
      <AdminHeader
        title="Cidades atendidas"
        description="Aparecem na seção “Onde atendemos”, no formulário e nos dados estruturados para o Google. Cadastre apenas cidades em que o atendimento está confirmado — não são criadas páginas separadas por cidade."
      />
      <div className="rounded-2xl border border-ice-200 bg-white p-6">
        <ServiceAreaForm content={area} />
      </div>
    </div>
  );
}
