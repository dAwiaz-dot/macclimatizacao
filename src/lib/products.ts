import { randomUUID } from "crypto";
import { deleteJson, listJson, readJson, writeJson } from "@/lib/admin/blob-store";
import { slugify } from "@/lib/slug";

import type { Product } from "@/lib/product-types";
export * from "@/lib/product-types";

export type ProductInput = Omit<Product, "id" | "slug" | "created_at" | "updated_at" | "image_url"> & {
  images: string[];
};

const PRODUCTS_PREFIX = "data/products/";
const productPath = (id: string) => `${PRODUCTS_PREFIX}${id}.json`;

type StoredProduct = Partial<Product> & { id: string; name: string; created_at: string };

export function normalizeProduct(raw: StoredProduct): Product {
  const images = raw.images?.length ? raw.images : raw.image_url ? [raw.image_url] : [];
  return {
    id: raw.id,
    slug: raw.slug || `${slugify(raw.name)}-${raw.id.slice(0, 6)}`,
    name: raw.name,
    brand: raw.brand ?? "",
    model: raw.model ?? "",
    category: raw.category ?? "",
    description: raw.description ?? "",
    image_url: images[0] ?? "",
    images,
    btus: typeof raw.btus === "number" ? raw.btus : null,
    voltage: raw.voltage ?? "",
    technology: raw.technology ?? "",
    cycle: raw.cycle ?? "",
    energy_class: raw.energy_class ?? "",
    price: typeof raw.price === "number" ? raw.price : null,
    availability: raw.availability ?? "disponivel",
    active: raw.active ?? true,
    featured: raw.featured ?? false,
    order: typeof raw.order === "number" ? raw.order : 0,
    created_at: raw.created_at,
    updated_at: raw.updated_at,
  };
}

function sortProducts(a: Product, b: Product) {
  if (a.order !== b.order) return a.order - b.order;
  return b.created_at.localeCompare(a.created_at);
}

/** Todos os produtos (inclusive inativos) — uso do painel. */
export async function getProducts(): Promise<Product[]> {
  const products = await listJson<StoredProduct>(PRODUCTS_PREFIX);
  return products.map(normalizeProduct).sort(sortProducts);
}

/** Apenas produtos ativos — uso do site público. */
export async function getPublicProducts(): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.active);
}

export async function getProductById(id: string): Promise<Product | null> {
  const raw = await readJson<StoredProduct>(productPath(id));
  return raw ? normalizeProduct(raw) : null;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return (await getPublicProducts()).find((p) => p.slug === slug) ?? null;
}

export async function getProductCategories(): Promise<string[]> {
  const products = await getPublicProducts();
  return Array.from(new Set(products.map((product) => product.category).filter(Boolean))).sort();
}

export async function createProduct(input: ProductInput): Promise<void> {
  const id = randomUUID();
  const product: Product = {
    ...input,
    id,
    slug: `${slugify(input.name)}-${id.slice(0, 6)}`,
    image_url: input.images[0] ?? "",
    created_at: new Date().toISOString(),
  };
  await writeJson(productPath(id), product);
}

export async function updateProduct(id: string, input: ProductInput): Promise<void> {
  const existing = await getProductById(id);
  const product: Product = {
    ...input,
    id,
    // O endereço da página do produto não muda quando o nome é editado.
    slug: existing?.slug ?? `${slugify(input.name)}-${id.slice(0, 6)}`,
    image_url: input.images[0] ?? "",
    created_at: existing?.created_at ?? new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  await writeJson(productPath(id), product);
}

export async function setProductFlags(
  id: string,
  flags: Partial<Pick<Product, "active" | "featured" | "order">>
): Promise<void> {
  const existing = await readJson<StoredProduct>(productPath(id));
  if (!existing) return;
  await writeJson(productPath(id), { ...existing, ...flags, updated_at: new Date().toISOString() });
}

export async function deleteProduct(id: string): Promise<void> {
  await deleteJson(productPath(id));
}

