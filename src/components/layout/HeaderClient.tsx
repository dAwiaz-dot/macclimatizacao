"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks } from "./nav-links";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buttonClasses } from "@/components/ui/Button";
import { company } from "@/data/company";
import { phoneHref, whatsAppUrlFor } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function HeaderClient({ ctaLabel, logoSrc }: { ctaLabel: string; logoSrc: string }) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] duration-200",
        scrolled ? "border-ice-200 shadow-soft" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo src={logoSrc} className="h-10 sm:h-11" />

        <nav className="hidden items-center xl:flex" aria-label="Menu principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={clsx(
                "whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors 2xl:px-3",
                isActive(pathname, link.href)
                  ? "text-mac-sky-600"
                  : "text-mac-navy-600 hover:text-mac-navy-800"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <a
            href={phoneHref}
            onClick={() => trackEvent("phone_click", { location: "header" })}
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-semibold text-mac-navy-700 hover:bg-ice-100 2xl:flex"
            aria-label={`Ligar para ${company.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <a
            href={whatsAppUrlFor("header")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "header" })}
            className={buttonClasses("whatsapp", "sm", "whitespace-nowrap")}
          >
            <WhatsAppIcon className="h-4 w-4" />
            {ctaLabel}
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-mac-navy-800 hover:bg-ice-100 xl:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto border-t border-ice-200 bg-white px-4 pb-28 pt-4 xl:hidden"
        >
          <nav className="flex flex-col" aria-label="Menu mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={clsx(
                  "border-b border-ice-100 px-2 py-4 text-lg font-semibold",
                  isActive(pathname, link.href) ? "text-mac-sky-600" : "text-mac-navy-800"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={whatsAppUrlFor("header")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "mobile_menu" })}
            className={buttonClasses("whatsapp", "lg", "mt-6 w-full")}
          >
            <WhatsAppIcon className="h-5 w-5" />
            {ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
}
