"use server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteImage } from "@/lib/admin/blob-store";
import { resolveImages } from "@/lib/admin/form-images";
import {
  createPortfolioItem,
  deletePortfolioItem,
  getPortfolioItemById,
  portfolioCategories,
  updatePortfolioItem,
  type PortfolioCategory,
  type PortfolioInput,
} from "@/lib/portfolio";

export type PortfolioFormState = { error?: string };

function parse(fd: FormData): Omit<PortfolioInput, "images"> | { error: string } {
  const s = (k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);
  const title = s("title", 120);
  if (!title) return { error: "Informe um título para o trabalho realizado." };
  const category = s("category", 30) as PortfolioCategory;
  const date = s("service_date", 10);
  return {
    title,
    description: s("description", 1500) || null,
    service_date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
    category: portfolioCategories.some((c) => c.id === category) ? category : "",
    city: s("city", 60),
    active: fd.get("active") === "on",
    order: Math.round(Number(fd.get("order")) || 0),
  };
}

function refresh() {
  revalidatePath("/", "layout");
  revalidatePath("/admin/portfolio");
}

export async function createPortfolioItemAction(_prev: PortfolioFormState, fd: FormData): Promise<PortfolioFormState> {
  await requireAdmin();
  const data = parse(fd);
  if ("error" in data) return data;
  const { images, error } = await resolveImages(fd, "portfolio", []);
  if (error) return { error };
  if (images.length === 0) return { error: "Adicione pelo menos uma foto do trabalho." };
  await createPortfolioItem({ ...data, images });
  refresh();
  redirect("/admin/portfolio");
}

export async function updatePortfolioItemAction(id: string, _prev: PortfolioFormState, fd: FormData): Promise<PortfolioFormState> {
  await requireAdmin();
  const existing = await getPortfolioItemById(id);
  if (!existing) return { error: "Trabalho não encontrado." };
  const data = parse(fd);
  if ("error" in data) return data;
  const { images, error } = await resolveImages(fd, "portfolio", existing.images);
  if (error) return { error };
  if (images.length === 0) return { error: "Mantenha pelo menos uma foto." };
  await updatePortfolioItem(id, { ...data, images });
  await Promise.all(existing.images.filter((u) => !images.includes(u)).map(deleteImage));
  refresh();
  redirect("/admin/portfolio");
}

export async function deletePortfolioItemAction(id: string) {
  await requireAdmin();
  const existing = await getPortfolioItemById(id);
  await deletePortfolioItem(id);
  if (existing) await Promise.all(existing.images.map(deleteImage));
  refresh();
}
