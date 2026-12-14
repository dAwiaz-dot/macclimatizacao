import type { Lead } from "@/lib/leads-types";

export function filterLeads(leads: Lead[], q?: string, status?: string): Lead[] {
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const query = norm(q?.trim() ?? "");
  return leads.filter((l) => {
    if (status && l.status !== status) return false;
    if (query) {
      const hay = norm(`${l.name} ${l.phone} ${l.city} ${l.service} ${l.details}`);
      if (!hay.includes(query) && !l.phone.replace(/\D/g, "").includes(query.replace(/\D/g, "") || "§")) return false;
    }
    return true;
  });
}
