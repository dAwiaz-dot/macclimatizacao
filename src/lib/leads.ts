import "server-only";
import { randomUUID } from "crypto";
import { deleteJson, listJson, readJson, writeJson } from "@/lib/admin/blob-store";
import type { Lead, LeadStatus } from "@/lib/leads-types";

export * from "@/lib/leads-types";

// Solicitações de orçamento enviadas pelo site. Dados pessoais mínimos
// (nome, telefone, cidade) — só o painel autenticado lê esta coleção.
const PREFIX = "data/leads/";
const leadPath = (id: string) => `${PREFIX}${id}.json`;

export async function getLeads(): Promise<Lead[]> {
  const leads = await listJson<Lead>(PREFIX);
  return leads.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function getLeadById(id: string): Promise<Lead | null> {
  return readJson<Lead>(leadPath(id));
}

export async function createLead(
  input: Omit<Lead, "id" | "created_at" | "status" | "notes">
): Promise<string> {
  const id = randomUUID();
  const lead: Lead = {
    ...input,
    id,
    status: "novo",
    notes: "",
    created_at: new Date().toISOString(),
  };
  await writeJson(leadPath(id), lead);
  return id;
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; notes?: string }
): Promise<void> {
  const lead = await getLeadById(id);
  if (!lead) return;
  await writeJson(leadPath(id), { ...lead, ...patch, updated_at: new Date().toISOString() });
}

export async function deleteLead(id: string): Promise<void> {
  await deleteJson(leadPath(id));
}
