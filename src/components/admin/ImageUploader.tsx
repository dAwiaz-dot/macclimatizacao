"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, X } from "lucide-react";

const MAX_SIDE = 2000;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

/** Comprime no navegador (WebP, até 2000px) antes de enviar — upload mais rápido no celular. */
async function compress(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
  } catch {
    return file;
  }
}

type Item = { key: string; url: string; file?: File };

/**
 * Campo de imagens: pré-visualização, validação, compressão e ordem.
 * Envia `existingImages` (URLs mantidas, na ordem) e `newImages` (arquivos)
 * mais `imageOrder` com a ordem final misturando os dois.
 */
export function ImageUploader({
  initial = [],
  multiple = true,
  label = "Fotos",
  hint,
  required,
}: {
  initial?: string[];
  multiple?: boolean;
  label?: string;
  hint?: string;
  required?: boolean;
}) {
  const [items, setItems] = useState<Item[]>(initial.map((url) => ({ key: url, url })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const hiddenFiles = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);
  busyRef.current = busy;

  // Impede salvar enquanto as fotos ainda estão sendo otimizadas.
  useEffect(() => {
    const form = hiddenFiles.current?.form;
    if (!form) return;
    const onSubmit = (e: Event) => {
      if (busyRef.current) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setError("Aguarde as fotos terminarem de carregar e tente salvar de novo.");
      }
    };
    form.addEventListener("submit", onSubmit, true);
    return () => form.removeEventListener("submit", onSubmit, true);
  }, []);

  function syncFiles(next: Item[]) {
    const dt = new DataTransfer();
    next.forEach((i) => i.file && dt.items.add(i.file));
    if (hiddenFiles.current) hiddenFiles.current.files = dt.files;
  }

  async function onPick(list: FileList | null) {
    if (!list?.length) return;
    setError("");
    setBusy(true);
    const picked: Item[] = [];
    for (const f of Array.from(list)) {
      if (!ACCEPTED.includes(f.type)) {
        setError(`"${f.name}" não é uma imagem aceita (use JPG, PNG, WebP ou AVIF).`);
        continue;
      }
      if (f.size > 25 * 1024 * 1024) {
        setError(`"${f.name}" é grande demais (máx. 25 MB).`);
        continue;
      }
      const c = await compress(f);
      picked.push({ key: `${Date.now()}-${Math.random()}`, url: URL.createObjectURL(c), file: c });
    }
    const next = multiple ? [...items, ...picked] : picked.slice(0, 1).length ? picked.slice(0, 1) : items;
    setItems(next);
    syncFiles(next);
    setBusy(false);
    if (fileInput.current) fileInput.current.value = "";
  }

  function move(index: number, dir: -1 | 1) {
    const next = [...items];
    const [it] = next.splice(index, 1);
    next.splice(index + dir, 0, it);
    setItems(next);
    syncFiles(next);
  }

  function remove(index: number) {
    const next = items.filter((_, i) => i !== index);
    setItems(next);
    syncFiles(next);
  }

  // Ordem final: "e:<url>" para existentes, "n:<índice do arquivo>" para novas.
  let n = 0;
  const order = items.map((i) => (i.file ? `n:${n++}` : `e:${i.url}`));

  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-mac-navy-800">{label}</span>
      <input type="hidden" name="imageOrder" value={JSON.stringify(order)} />
      <input ref={hiddenFiles} type="file" name="newImages" multiple className="hidden" tabIndex={-1} aria-hidden="true" />
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {items.map((item, i) => (
          <div key={item.key} className="group relative aspect-square overflow-hidden rounded-xl border border-ice-200 bg-ice-100">
            <Image src={item.url} alt={`Foto ${i + 1}`} fill sizes="160px" className="object-cover" unoptimized={!!item.file} />
            {i === 0 && multiple && <span data-cover className="absolute left-1.5 top-1.5 rounded-md bg-mac-navy-800 px-1.5 py-0.5 text-[10px] font-bold text-white">Capa</span>}
            <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between gap-1">
              {multiple && (
                <span className="flex gap-1">
                  <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-mac-navy-700 disabled:opacity-30" aria-label="Mover para a esquerda"><ArrowLeft className="h-3.5 w-3.5" /></button>
                  <button type="button" disabled={i === items.length - 1} onClick={() => move(i, 1)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-mac-navy-700 disabled:opacity-30" aria-label="Mover para a direita"><ArrowRight className="h-3.5 w-3.5" /></button>
                </span>
              )}
              <button type="button" onClick={() => remove(i)} className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-red-600" aria-label="Remover foto"><X className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
        {(multiple || items.length === 0) && (
          <button type="button" onClick={() => fileInput.current?.click()} className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-ice-200 text-sm font-semibold text-mac-navy-500 hover:border-mac-sky-400 hover:text-mac-sky-600">
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
            {busy ? "Otimizando…" : "Adicionar"}
          </button>
        )}
      </div>
      <input ref={fileInput} type="file" accept={ACCEPTED.join(",")} multiple={multiple} className="hidden" onChange={(e) => onPick(e.target.files)} />
      {hint && <p className="mt-2 text-xs text-slate-500">{hint}</p>}
      {required && items.length === 0 && <p className="mt-2 text-xs text-amber-700">Adicione pelo menos uma foto.</p>}
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
