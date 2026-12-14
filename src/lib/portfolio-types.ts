export const portfolioCategories = [
  { id: "instalacoes", label: "Instalações" },
  { id: "higienizacoes", label: "Higienizações" },
  { id: "manutencoes", label: "Manutenções" },
  { id: "infraestrutura", label: "Infraestrutura" },
  { id: "residencial", label: "Atendimento residencial" },
  { id: "comercial", label: "Atendimento comercial" },
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number]["id"] | "";

export type PortfolioItem = {
  id: string;
  title: string;
  description: string | null;
  service_date: string | null;
  image_url: string; // foto de capa (compatibilidade)
  images: string[];
  category: PortfolioCategory;
  city: string;
  active: boolean;
  order: number;
  created_at: string;
};
