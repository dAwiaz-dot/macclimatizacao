"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Home, Package, Phone, Wrench } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { phoneHref, whatsAppUrlFor } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const itemClass =
  "flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold";

/** Barra fixa inferior (até 1023px). O <body> recebe padding (.has-bottom-bar) para não cobrir o conteúdo. */
export function MobileBottomBar() {
  const pathname = usePathname() || "/";
  const links = [
    { href: "/", label: "Início", icon: Home },
    { href: "/servicos", label: "Serviços", icon: Wrench },
    { href: "/produtos", label: "Produtos", icon: Package },
  ];

  return (
    <nav
      aria-label="Atalhos"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ice-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="flex h-[68px] items-stretch">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={clsx(itemClass, active ? "text-mac-sky-600" : "text-mac-navy-500")}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </Link>
          );
        })}
        <a
          href={phoneHref}
          onClick={() => trackEvent("phone_click", { location: "bottom_bar" })}
          className={clsx(itemClass, "text-mac-navy-500")}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Ligar
        </a>
        <a
          href={whatsAppUrlFor("bottomBar")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "bottom_bar" })}
          className="m-2 flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-whatsapp-600 text-[11px] font-semibold text-white"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
