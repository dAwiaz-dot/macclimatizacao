import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { createLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, max);

/**
 * Recebe uma solicitação de orçamento do formulário público e grava no
 * painel (Solicitações de orçamento). Proteções: honeypot, tempo mínimo de
 * preenchimento, limite de envios por IP, tamanho máximo dos campos,
 * consentimento obrigatório (LGPD) e coleta mínima de dados.
 */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Muitos envios. Tente novamente em alguns minutos." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 10_000) return NextResponse.json({ ok: false }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot (campo invisível) e tempo mínimo: robôs preenchem rápido demais.
  if (clean(body.website, 100) || Number(body.elapsedMs) < 2500) {
    return NextResponse.json({ ok: true });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: "Consentimento necessário." }, { status: 400 });
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20).replace(/[^\d()\s+-]/g, "");
  const city = clean(body.city, 60);
  const service = clean(body.service, 80);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2 || digits.length < 10 || digits.length > 13 || !city || !service) {
    return NextResponse.json({ ok: false, error: "Dados inválidos." }, { status: 400 });
  }

  const equipment: Record<string, string> = {};
  if (body.equipment && typeof body.equipment === "object") {
    Object.entries(body.equipment as Record<string, unknown>)
      .slice(0, 12)
      .forEach(([k, v]) => {
        const key = clean(k, 40);
        const val = clean(v, 120);
        if (key && val) equipment[key] = val;
      });
  }

  await createLead({
    origin: clean(body.origin, 30) || "formulario",
    service,
    equipment,
    name,
    phone,
    city,
    details: clean(body.details, 1500),
  });

  revalidatePath("/admin");
  revalidatePath("/admin/orcamentos");
  return NextResponse.json({ ok: true });
}
