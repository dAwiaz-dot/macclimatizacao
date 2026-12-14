"use client";

import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsAppUrlFor } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useHideOnFooter } from "@/hooks/useHideOnFooter";

/** Botão flutuante só no desktop — no celular a barra inferior cumpre esse papel. */
export function WhatsAppFloatButton() {
  const hidden = useHideOnFooter();

  return (
    <a
      href={whatsAppUrlFor("floating")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      aria-label="Falar com a Mac Climatização no WhatsApp"
      className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lift transition-[opacity,transform] duration-200 hover:scale-105 lg:flex ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
