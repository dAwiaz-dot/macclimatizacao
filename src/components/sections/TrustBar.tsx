import { Wrench, ShieldCheck, Sparkles, Building2, MessageCircle } from "lucide-react";
import { getContent, defaultTrustBar } from "@/lib/site-content";

const icons = [Wrench, ShieldCheck, Sparkles, Building2, MessageCircle];

export async function TrustBar() {
  const content = await getContent("trustBar", defaultTrustBar);
  if (content.items.length === 0) return null;

  return (
    <section aria-label="Destaques" className="border-b border-ice-200 bg-white">
      <ul className="mx-auto flex w-full max-w-7xl snap-x gap-8 overflow-x-auto px-4 py-6 sm:px-6 lg:justify-between lg:px-8 [scrollbar-width:none]">
        {content.items.map((label, index) => {
          const Icon = icons[index % icons.length];
          return (
            <li key={label} className="flex shrink-0 snap-start items-center gap-3">
              <Icon className="h-5 w-5 text-mac-sky-500" aria-hidden="true" />
              <span className="whitespace-nowrap text-sm font-semibold text-mac-navy-700">{label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
