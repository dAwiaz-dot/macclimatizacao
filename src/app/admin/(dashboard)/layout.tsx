import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { LogOut, ExternalLink } from "lucide-react";
import { signOutAction } from "@/lib/admin/auth-actions";
import { isAuthConfigured } from "@/lib/admin/env";
import { isAdmin } from "@/lib/admin/require-admin";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminNav } from "@/components/admin/AdminNav";
import { getLeads } from "@/lib/leads";

export const metadata: Metadata = {
  title: "Painel",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isAuthConfigured) return <AdminSetupNotice />;
  if (!(await isAdmin())) redirect("/admin/login");

  const newLeads = (await getLeads()).filter((l) => l.status === "novo").length;

  return (
    <div className="min-h-screen bg-ice-100 lg:flex">
      <aside className="sticky top-0 z-40 flex h-16 items-center justify-between bg-mac-navy-800 px-4 lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:items-stretch lg:justify-start lg:overflow-y-auto lg:px-4 lg:py-6">
        <Link href="/admin" className="flex items-center gap-2.5 lg:mb-8 lg:px-3">
          <span className="relative h-8 w-8 overflow-hidden rounded-lg bg-white">
            <Image src="/images/logo/mac-climatizacao-icon.png" alt="" fill sizes="32px" className="object-contain p-0.5" />
          </span>
          <span className="text-sm font-bold text-white">Painel MAC</span>
        </Link>
        <AdminNav newLeads={newLeads} />
        <div className="hidden space-y-2 border-t border-white/10 pt-4 lg:mt-auto lg:block">
          <Link href="/" target="_blank" className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-mac-navy-200 hover:text-white">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Ver site
          </Link>
          <form action={signOutAction}>
            <button type="submit" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-mac-navy-100 hover:bg-white/5 hover:text-white">
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sair
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">{children}</main>
    </div>
  );
}
