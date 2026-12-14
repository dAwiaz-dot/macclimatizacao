// Tipos e formatação de produtos — seguro para importar em componentes de cliente.

// Registros antigos só tinham id, name, category, image_url e created_at.
// Todos os campos novos são opcionais no arquivo e recebem padrão na
// leitura (normalizeProduct) — nada do que já está gravado é alterado.
export type Availability = "disponivel" | "sob-encomenda" | "indisponivel";
export type Technology = "inverter" | "convencional" | "";
export type Cycle = "frio" | "quente-frio" | "";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  description: string;
  image_url: string; // foto principal (mantido para compatibilidade)
  images: string[]; // todas as fotos, a principal primeiro
  btus: number | null;
  voltage: string;
  technology: Technology;
  cycle: Cycle;
  energy_class: string;
  price: number | null;
  availability: Availability;
  active: boolean;
  featured: boolean;
  order: number;
  created_at: string;
  updated_at?: string;
};

export function formatPrice(price: number | null): string {
  if (price === null) return "Consulte o valor";
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export const availabilityLabel: Record<Availability, string> = {
  disponivel: "Disponível",
  "sob-encomenda": "Sob encomenda",
  indisponivel: "Indisponível no momento",
};

export const technologyLabel: Record<Exclude<Technology, "">, string> = {
  inverter: "Inverter",
  convencional: "Convencional",
};

export const cycleLabel: Record<Exclude<Cycle, "">, string> = {
  frio: "Só frio",
  "quente-frio": "Quente/frio",
};
