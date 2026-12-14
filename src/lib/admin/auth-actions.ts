"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "crypto";
import { adminPassword, adminUsername, isAuthConfigured } from "./env";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "./session";
import { rateLimit } from "@/lib/rate-limit";

export type LoginFormState = {
  error?: string;
};

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function loginAction(
  _prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  if (!isAuthConfigured) {
    return { error: "O login ainda não foi configurado no servidor." };
  }

  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`login:${ip}`, 8, 15 * 60 * 1000)) {
    return { error: "Muitas tentativas. Aguarde alguns minutos e tente de novo." };
  }

  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const okUser = safeEqual(username, adminUsername);
  const okPass = safeEqual(password, adminPassword);
  if (!okUser || !okPass) {
    return { error: "Usuário ou senha inválidos. Tente novamente." };
  }

  const token = await createSessionToken();
  cookies().set(SESSION_COOKIE, token, sessionCookieOptions);
  redirect("/admin");
}

export async function signOutAction() {
  cookies().delete(SESSION_COOKIE);
  redirect("/admin/login");
}
