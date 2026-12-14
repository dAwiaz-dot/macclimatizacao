"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

type Props = {
  beforeLabel: string;
  afterLabel: string;
  beforeImageUrl: string;
  afterImageUrl: string;
};

/** Comparação antes/depois: arraste (mouse/toque) ou use as setas do teclado. */
export function BeforeAfterSlider({ beforeLabel, afterLabel, beforeImageUrl, afterImageUrl }: Props) {
  const [position, setPosition] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function update(clientX: number) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPosition(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  }

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-2xl bg-ice-100 sm:aspect-video"
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={afterImageUrl} alt={afterLabel} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={beforeImageUrl} alt={beforeLabel} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" draggable={false} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-mac-navy-900/75 px-3 py-1 text-xs font-semibold text-white">Antes</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-mac-sky-500 px-3 py-1 text-xs font-semibold text-white">Depois</span>

      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-mac-navy-800 shadow-lift">
          <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Comparar antes e depois"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
