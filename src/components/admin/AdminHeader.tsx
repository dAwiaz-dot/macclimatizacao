import Link from "next/link";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

export function AdminHeader({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-mac-navy-800">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-slate-500">{description}</p>}
      </div>
      <div className="flex gap-2">
        {children}
        {action && (
          <Link href={action.href} className="inline-flex h-11 items-center gap-2 rounded-xl bg-mac-sky-500 px-4 text-sm font-semibold text-white hover:bg-mac-sky-600">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {action.label}
          </Link>
        )}
      </div>
    </div>
  );
}
