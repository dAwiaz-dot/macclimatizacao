import "server-only";
import { uploadImage, UploadValidationError } from "./blob-store";

/**
 * Lê o campo do <ImageUploader>: envia as fotos novas e devolve a lista
 * final de URLs na ordem escolhida. URLs existentes só são aceitas se já
 * estiverem na lista permitida (evita injetar caminhos arbitrários).
 */
export async function resolveImages(
  formData: FormData,
  folder: Parameters<typeof uploadImage>[1],
  allowedExisting: string[]
): Promise<{ images: string[]; error?: string }> {
  let order: string[] = [];
  try {
    order = JSON.parse(String(formData.get("imageOrder") ?? "[]"));
  } catch {
    order = [];
  }
  // Duck typing: o File do FormData do servidor nem sempre é a mesma classe global.
  const files = formData
    .getAll("newImages")
    .filter((f): f is File => typeof f === "object" && f !== null && "arrayBuffer" in f && (f as File).size > 0);
  const uploaded: string[] = [];
  try {
    for (const f of files) uploaded.push(await uploadImage(f, folder));
  } catch (err) {
    return { images: [], error: err instanceof UploadValidationError ? err.message : "Não foi possível enviar as imagens. Tente novamente." };
  }
  const allowed = new Set(allowedExisting);
  const images: string[] = [];
  for (const token of order.slice(0, 20)) {
    if (typeof token !== "string") continue;
    if (token.startsWith("e:") && allowed.has(token.slice(2))) images.push(token.slice(2));
    if (token.startsWith("n:")) {
      const url = uploaded[Number(token.slice(2))];
      if (url) images.push(url);
    }
  }
  return { images };
}
