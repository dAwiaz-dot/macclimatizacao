import { mkdir, readdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";

// Armazenamento em disco local (funciona em qualquer host com filesystem
// persistente, como um Volume do Railway) — substitui o antigo Vercel Blob.
// Cada registro continua sendo o seu próprio arquivo (mesmo esquema de
// caminhos de antes: data/<coleção>/<id>.json), só que gravado direto no
// disco em vez de subir para um serviço externo.
//
// DATA_ROOT deve apontar para um diretório persistente entre deploys. No
// Railway, crie um Volume e defina DATA_ROOT com o caminho de montagem dele
// (ex.: /data). Sem essa variável, os dados ficam em ./.data dentro do
// projeto — ótimo para rodar localmente, mas não sobrevive a um redeploy
// num host com filesystem efêmero.
const DATA_ROOT = process.env.DATA_ROOT || path.join(process.cwd(), ".data");
const JSON_DIR = path.join(DATA_ROOT, "data");
const UPLOADS_DIR = path.join(DATA_ROOT, "uploads");

function jsonFilePath(pathname: string): string {
  // pathname vem no formato "data/<coleção>/<id>.json" — removemos o
  // prefixo "data/" pois já é a raiz de JSON_DIR.
  const relative = pathname.startsWith("data/") ? pathname.slice(5) : pathname;
  return path.join(JSON_DIR, relative);
}

async function readJsonFile<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function listJson<T>(prefix: string): Promise<T[]> {
  const dirPath = jsonFilePath(prefix);

  let entries: string[];
  try {
    entries = await readdir(dirPath);
  } catch {
    return [];
  }

  const items = await Promise.all(
    entries
      .filter((name) => name.endsWith(".json"))
      .map((name) => readJsonFile<T>(path.join(dirPath, name)))
  );

  return items.filter((item): item is Awaited<T> => item !== null);
}

export async function readJson<T>(pathname: string): Promise<T | null> {
  return readJsonFile<T>(jsonFilePath(pathname));
}

export async function writeJson(pathname: string, data: unknown): Promise<void> {
  const filePath = jsonFilePath(pathname);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function deleteJson(pathname: string): Promise<void> {
  try {
    await rm(jsonFilePath(pathname));
  } catch (err) {
    console.error(`Erro ao remover ${pathname} do disco:`, err);
  }
}

function uploadUrlToFilePath(url: string): string {
  // uploadImage sempre retorna um caminho raiz-relativo "/uploads/...".
  const relative = url.replace(/^\/?uploads\//, "");
  return path.join(UPLOADS_DIR, relative);
}

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024; // 12 MB antes da compressão

function detectImageType(buf: Buffer): "jpeg" | "png" | "webp" | "avif" | "gif" | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (buf.toString("ascii", 4, 8) === "ftyp" && /avi[fs]|mif1|heic/.test(buf.toString("ascii", 8, 12))) return "avif";
  if (buf.toString("ascii", 0, 3) === "GIF") return "gif";
  return null;
}

export class UploadValidationError extends Error {}

/**
 * Valida (pelo conteúdo real do arquivo, não pela extensão), redimensiona
 * para no máximo 2000px e grava em WebP. SVG e outros formatos são recusados.
 */
export async function uploadImage(
  file: File,
  folder: "products" | "portfolio" | "content" | "services" | "testimonials"
): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new UploadValidationError("A imagem passa de 12 MB. Escolha uma foto menor.");
  }
  const input = Buffer.from(await file.arrayBuffer());
  const type = detectImageType(input);
  if (!type) {
    throw new UploadValidationError("Formato não aceito. Envie JPG, PNG, WebP ou AVIF.");
  }

  let output: Buffer = input;
  let ext = type === "jpeg" ? "jpg" : type;
  try {
    const sharp = (await import("sharp")).default;
    output = await sharp(input, { animated: false })
      .rotate()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    ext = "webp";
  } catch (err) {
    // Sem sharp disponível, grava o original já validado.
    console.error("Compressão indisponível, gravando original:", err);
  }

  const base = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9\-_]/g, "_").slice(0, 60) || "imagem";
  const filename = `${Date.now()}-${base}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, folder, filename);

  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, output);

  return `/uploads/${folder}/${filename}`;
}

/** Envia várias imagens de um campo <input multiple>. Ignora campos vazios. */
export async function uploadImages(
  files: FormDataEntryValue[],
  folder: Parameters<typeof uploadImage>[1]
): Promise<string[]> {
  const urls: string[] = [];
  for (const entry of files) {
    if (typeof entry === "object" && entry !== null && "arrayBuffer" in entry && entry.size > 0) {
      urls.push(await uploadImage(entry as File, folder));
    }
  }
  return urls;
}

export async function deleteImage(url: string): Promise<void> {
  if (!url || !url.startsWith("/uploads/") || url.includes("..")) return;
  try {
    await rm(uploadUrlToFilePath(url));
  } catch (err) {
    console.error("Erro ao remover imagem do disco:", err);
  }
}
