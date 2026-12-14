"use server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { revalidatePath } from "next/cache";
import { deleteLead, leadStatuses, updateLead, type LeadStatus } from "@/lib/leads";

export async function updateLeadAction(id: string, fd: FormData) {
  await requireAdmin();
  const status = String(fd.get("status") ?? "") as LeadStatus;
  const notes = String(fd.get("notes") ?? "").slice(0, 2000);
  await updateLead(id, {
    ...(leadStatuses.some((s) => s.id === status) ? { status } : {}),
    notes,
  });
  revalidatePath("/admin/orcamentos");
  revalidatePath("/admin");
}

export async function deleteLeadAction(id: string) {
  await requireAdmin();
  await deleteLead(id);
  revalidatePath("/admin/orcamentos");
  revalidatePath("/admin");
}
