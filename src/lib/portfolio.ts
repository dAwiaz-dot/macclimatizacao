import { randomUUID } from "crypto";
import { deleteJson, listJson, readJson, writeJson } from "@/lib/admin/blob-store";
import type { PortfolioItem } from "@/lib/portfolio-types";

export * from "@/lib/portfolio-types";

type Stored = Partial<PortfolioItem> & { id: string; title: string; created_at: string };

const PORTFOLIO_PREFIX = "data/portfolio/";
const portfolioPath = (id: string) => `${PORTFOLIO_PREFIX}${id}.json`;

function normalize(raw: Stored): PortfolioItem {
  const images = raw.images?.length ? raw.images : raw.image_url ? [raw.image_url] : [];
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description ?? null,
    service_date: raw.service_date ?? null,
    image_url: images[0] ?? "",
    images,
    category: raw.category ?? "",
    city: raw.city ?? "",
    active: raw.active ?? true,
    order: typeof raw.order === "number" ? raw.order : 0,
    created_at: raw.created_at,
  };
}

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const items = (await listJson<Stored>(PORTFOLIO_PREFIX)).map(normalize);
  return items.sort((a, b) => a.order - b.order || b.created_at.localeCompare(a.created_at));
}

export async function getPublicPortfolioItems(): Promise<PortfolioItem[]> {
  return (await getPortfolioItems()).filter((item) => item.active && item.images.length > 0);
}

export async function getPortfolioItemById(id: string): Promise<PortfolioItem | null> {
  const raw = await readJson<Stored>(portfolioPath(id));
  return raw ? normalize(raw) : null;
}

export type PortfolioInput = Omit<PortfolioItem, "id" | "created_at" | "image_url">;

export async function createPortfolioItem(input: PortfolioInput): Promise<void> {
  const id = randomUUID();
  await writeJson(portfolioPath(id), {
    ...input,
    id,
    image_url: input.images[0] ?? "",
    created_at: new Date().toISOString(),
  });
}

export async function updatePortfolioItem(id: string, input: PortfolioInput): Promise<void> {
  const existing = await getPortfolioItemById(id);
  await writeJson(portfolioPath(id), {
    ...input,
    id,
    image_url: input.images[0] ?? "",
    created_at: existing?.created_at ?? new Date().toISOString(),
  });
}

export async function deletePortfolioItem(id: string): Promise<void> {
  await deleteJson(portfolioPath(id));
}
