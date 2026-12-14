// Metodologia simplificada (estimativa, não substitui o dimensionamento técnico):
//   área × fator de insolação (600 / 700 / 800 BTU/h por m²)
//   + 600 BTU/h por pessoa além da primeira
//   + 600 BTU/h por equipamento eletrônico que gera calor
//   × ajuste do tipo de ambiente (cozinha e comércio aquecem mais)
// Depois arredonda para a capacidade comercial imediatamente acima.

export const sunOptions = [
  { id: "pouco", label: "Pouco sol", hint: "Sombra a maior parte do dia", factor: 600 },
  { id: "manha", label: "Sol da manhã", hint: "Sol em parte do dia", factor: 700 },
  { id: "tarde", label: "Sol da tarde", hint: "Sol forte ou o dia todo", factor: 800 },
] as const;

export const roomOptions = [
  { id: "quarto", label: "Quarto", multiplier: 1 },
  { id: "sala", label: "Sala de estar", multiplier: 1 },
  { id: "escritorio", label: "Escritório", multiplier: 1.05 },
  { id: "cozinha", label: "Cozinha / área gourmet", multiplier: 1.15 },
  { id: "comercio", label: "Loja / comércio", multiplier: 1.1 },
] as const;

export const commercialCapacities = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];

export type BtuInput = {
  area: number;
  people: number;
  electronics: number;
  sun: (typeof sunOptions)[number]["id"];
  room: (typeof roomOptions)[number]["id"];
};

export type BtuResult = {
  estimate: number;
  suggested: number | null; // null = acima de 60.000, precisa de projeto
};

export function calculateBtus(input: BtuInput): BtuResult {
  const sun = sunOptions.find((s) => s.id === input.sun) ?? sunOptions[1];
  const room = roomOptions.find((r) => r.id === input.room) ?? roomOptions[0];
  const area = Math.max(0, input.area);
  const people = Math.max(1, Math.floor(input.people));
  const electronics = Math.max(0, Math.floor(input.electronics));

  const raw = (area * sun.factor + (people - 1) * 600 + electronics * 600) * room.multiplier;
  const estimate = Math.round(raw / 100) * 100;
  const suggested = commercialCapacities.find((c) => c >= estimate) ?? null;
  return { estimate, suggested };
}
