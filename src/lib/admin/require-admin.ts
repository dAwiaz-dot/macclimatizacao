import "server-only";
import { cookies } from "next/headers";
import { isAuthConfigured } from "./env";
import { isValidSessionToken, SESSION_COOKIE } from "./session";

/**
 * Validação no servidor para toda ação administrativa. Server Actions podem
 * ser chamadas diretamente por POST, então não basta a página estar
 * protegida: cada ação chama isto antes de gravar qualquer coisa.
 */
export async function isAdmin(): Promise<boolean> {
  if (!isAuthConfigured) return false;
  return isValidSessionToken(cookies().get(SESSION_COOKIE)?.value);
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) {
    throw new Error("Não autorizado");
  }
}
