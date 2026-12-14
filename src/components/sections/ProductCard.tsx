import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { clsx } from "clsx";
import type { Product } from "@/lib/product-types";
import { availabilityLabel, formatPrice, technologyLabel } from "@/lib/product-types";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsAppUrlForProduct } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const specs = [
    product.btus ? `${product.btus.toLocaleString("pt-BR")} BTUs` : "",
    product.technology ? technologyLabel[product.technology] : "",
    product.voltage,
  ].filter(Boolean);

  return (
    <article className="group card relative flex flex-col overflow-hidden transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] bg-ice-100">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={`${product.name}${product.brand ? ` ${product.brand}` : ""}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-mac-navy-300">
            <Package className="h-10 w-10" aria-hidden="true" />
          </div>
        )}
        {product.availability !== "disponivel" && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-mac-navy-600 shadow-soft">
            {availabilityLabel[product.availability]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {[product.brand, product.category].filter(Boolean).join(" · ")}
        </p>
        <h3 className="mt-1.5 font-bold leading-snug text-mac-navy-800">
          <Link href={`/produtos/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        {specs.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {specs.map((s) => (
              <li key={s} className="rounded-md bg-ice-100 px-2 py-0.5 text-xs font-medium text-mac-navy-600">
                {s}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className={clsx("font-display font-extrabold", product.price === null ? "text-sm text-mac-navy-500" : "text-lg text-mac-navy-800")}>
            {formatPrice(product.price)}
          </p>
          <TrackedLink
            href={whatsAppUrlForProduct(product)}
            event="whatsapp_click"
            eventParams={{ location: "product_card", product: product.slug }}
            className="relative z-10 inline-flex h-10 items-center gap-1.5 rounded-xl bg-whatsapp-600 px-3.5 text-sm font-semibold text-white hover:bg-whatsapp-700"
            aria-label={`Pedir orçamento de ${product.name} pelo WhatsApp`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Orçamento
          </TrackedLink>
        </div>
      </div>
    </article>
  );
}
