import { NextResponse, type NextRequest } from "next/server";
import { isAdmin } from "@/lib/admin/require-admin";
import { getLeads, leadStatuses } from "@/lib/leads";
import { filterLeads } from "../filter";

export const dynamic = "force-dynamic";

// Escapa e neutraliza fórmulas (=, +, -, @) para evitar injeção em planilhas.
function cell(v: string): string {
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const sp = request.nextUrl.searchParams;
  const leads = filterLeads(await getLeads(), sp.get("q") ?? undefined, sp.get("status") ?? undefined);
  const header = ["Data", "Status", "Nome", "Telefone", "Cidade", "Serviço", "Equipamento", "Detalhes", "Anotações", "Origem"];
  const rows = leads.map((l) => [
    new Date(l.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
    leadStatuses.find((s) => s.id === l.status)?.label ?? l.status,
    l.name,
    l.phone,
    l.city,
    l.service,
    Object.entries(l.equipment).map(([k, v]) => `${k}: ${v}`).join(" | "),
    l.details,
    l.notes,
    l.origin,
  ]);
  const csv = "﻿" + [header, ...rows].map((r) => r.map((c) => cell(String(c ?? ""))).join(";")).join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="orcamentos-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
