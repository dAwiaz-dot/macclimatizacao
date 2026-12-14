"use client";

import { useState } from "react";
import Image from "next/image";
import { Package } from "lucide-react";
import { clsx } from "clsx";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  if (images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-3xl bg-ice-100 text-mac-navy-300">
        <Package className="h-14 w-14" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-ice-200 bg-white">
        <Image src={images[active]} alt={`${alt} — foto ${active + 1}`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-label={`Ver foto ${i + 1}`} aria-current={i === active} className={clsx("relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white", i === active ? "border-mac-sky-500" : "border-ice-200 hover:border-mac-sky-300")}>
              <Image src={src} alt="" fill sizes="80px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
