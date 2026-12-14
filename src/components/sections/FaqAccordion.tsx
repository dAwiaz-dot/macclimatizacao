import { Plus } from "lucide-react";

/** Acordeão sem JavaScript (details/summary): acessível por teclado. */
export function FaqAccordion({ items }: { items: { question: string; answer: string; id?: string }[] }) {
  return (
    <div className="divide-y divide-ice-200 border-y border-ice-200">
      {items.map((item, index) => (
        <details key={item.id ?? item.question} className="group" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-base font-semibold text-mac-navy-800">{item.question}</h3>
            <Plus className="h-5 w-5 shrink-0 text-mac-sky-500 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="pb-5 pr-8 leading-relaxed text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
