"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Brand } from "./brand";
import { mainNavigation, utilityNavigation } from "./navigation";
import { cn } from "@/lib/cn";

export function Sidebar() {
  const pathname = usePathname();

  function navigationLink({
    href,
    icon: Icon,
    label,
  }: (typeof mainNavigation)[number]) {
    const isActive = pathname === href || pathname.startsWith(`${href}/`);

    return (
      <Link
        key={href}
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "group flex min-h-12 items-center gap-3 border-l-[3px] px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
          isActive
            ? "border-l-blue-400 bg-sidebar-active text-white"
            : "border-l-transparent text-sidebar-text hover:bg-sidebar-hover hover:text-white",
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn("size-4 shrink-0", isActive ? "text-blue-300" : "text-sidebar-muted")}
          strokeWidth={1.8}
        />
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[270px] flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-[88px] items-center border-b border-sidebar-border px-5">
        <Brand />
      </div>
      <nav aria-label="Navegação principal" className="space-y-1 px-3 py-5">
        {mainNavigation.map(navigationLink)}
      </nav>
      <nav aria-label="Navegação secundária" className="mt-auto space-y-1 border-t border-sidebar-border px-3 pt-3">
        {utilityNavigation.map(navigationLink)}
      </nav>
      <div className="m-3 mt-4 border border-[#34445f] bg-[#142138] p-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center bg-accent text-xs font-bold text-white">D</span>
          <div>
            <p className="text-xs font-semibold text-slate-100">Ambiente de desenvolvimento</p>
            <p className="mt-1 text-[11px] leading-4 text-sidebar-muted">Aplicação · Etapa 2</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
