export const leadStatuses = [
  { id: "novo", label: "Novo contato", tone: "bg-mac-sky-50 text-mac-sky-700" },
  { id: "em-atendimento", label: "Em atendimento", tone: "bg-amber-50 text-amber-700" },
  { id: "orcamento-enviado", label: "Orçamento enviado", tone: "bg-violet-50 text-violet-700" },
  { id: "agendado", label: "Serviço agendado", tone: "bg-frost-50 text-frost-600" },
  { id: "concluido", label: "Serviço concluído", tone: "bg-emerald-50 text-emerald-700" },
  { id: "nao-convertido", label: "Não convertido", tone: "bg-slate-100 text-slate-600" },
] as const;

export type LeadStatus = (typeof leadStatuses)[number]["id"];

export type Lead = {
  id: string;
  created_at: string;
  updated_at?: string;
  origin: string; // formulario | diagnostico | calculadora
  service: string;
  equipment: Record<string, string>;
  name: string;
  phone: string;
  city: string;
  details: string;
  status: LeadStatus;
  notes: string;
};
