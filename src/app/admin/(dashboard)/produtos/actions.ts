"use server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteImage } from "@/lib/admin/blob-store";
import { resolveImages } from "@/lib/admin/form-images";
import {
  createProduct,
  deleteProduct,
  getProductById,
  setProductFlags,
  updateProduct,
  type ProductInput,
} from "@/lib/products";
import type { Availability, Cycle, Technology } from "@/lib/product-types";

export type ProductFormState = { error?: string };

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const num = (v: string) => {
  const n = Number(v.replace(/\./g, "").replace(",", "."));
  return v && Number.isFinite(n) && n >= 0 ? n : null;
};

function parse(fd: FormData): Omit<ProductInput, "images"> | { error: string } {
  const name = str(fd, "name", 120);
  const category = str(fd, "category", 60);
  if (!name || !category) return { error: "Preencha o nome e a categoria do produto." };
  const technology = str(fd, "technology") as Technology;
  const cycle = str(fd, "cycle") as Cycle;
  const availability = str(fd, "availability") as Availability;
  return {
    name,
    category,
    brand: str(fd, "brand", 60),
    model: str(fd, "model", 80),
    description: str(fd, "description", 3000),
    btus: num(str(fd, "btus")),
    voltage: str(fd, "voltage", 30),
    technology: ["inverter", "convencional"].includes(technology) ? technology : "",
    cycle: ["frio", "quente-frio"].includes(cycle) ? cycle : "",
    energy_class: str(fd, "energy_class", 10),
    price: num(str(fd, "price")),
    availability: ["disponivel", "sob-encomenda", "indisponivel"].includes(availability) ? availability : "disponivel",
    active: fd.get("active") === "on",
    featured: fd.get("featured") === "on",
    order: Math.round(num(str(fd, "order")) ?? 0),
  };
}

function refresh() {
  revalidatePath("/", "layout");
  revalidatePath("/admin/produtos");
}

export async function createProductAction(_prev: ProductFormState, fd: FormData): Promise<ProductFormState> {
  await requireAdmin();
  const data = parse(fd);
  if ("error" in data) return data;
  const { images, error } = await resolveImages(fd, "products", []);
  if (error) return { error };
  if (images.length === 0) return { error: "Adicione pelo menos uma foto do produto." };
  await createProduct({ ...data, images });
  refresh();
  redirect("/admin/produtos");
}

export async function updateProductAction(id: string, _prev: ProductFormState, fd: FormData): Promise<ProductFormState> {
  await requireAdmin();
  const existing = await getProductById(id);
  if (!existing) return { error: "Produto não encontrado." };
  const data = parse(fd);
  if ("error" in data) return data;
  const { images, error } = await resolveImages(fd, "products", existing.images);
  if (error) return { error };
  if (images.length === 0) return { error: "Mantenha pelo menos uma foto do produto." };
  await updateProduct(id, { ...data, images });
  await Promise.all(existing.images.filter((u) => !images.includes(u)).map(deleteImage));
  refresh();
  redirect("/admin/produtos");
}

export async function toggleProductAction(id: string, field: "active" | "featured", value: boolean) {
  await requireAdmin();
  await setProductFlags(id, { [field]: value });
  refresh();
}

export async function setProductOrderAction(id: string, fd: FormData) {
  await requireAdmin();
  const order = Math.round(Number(fd.get("order")) || 0);
  await setProductFlags(id, { order });
  refresh();
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  const existing = await getProductById(id);
  await deleteProduct(id);
  if (existing) await Promise.all(existing.images.map(deleteImage));
  refresh();
}
