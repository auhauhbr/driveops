"use client";

import { Bell, ChevronDown, Search } from "lucide-react";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { ApiStatus } from "@/components/api-status";
import { MobileMenu } from "./mobile-menu";
import { pageTitles } from "./navigation";

export function Topbar() {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "DriveOps";

  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1540px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <MobileMenu />
          <div>
            <p className="truncate text-sm font-semibold text-foreground sm:text-[15px]">{title}</p>
            <p className="mt-1 hidden text-xs text-muted sm:block">Central de operação</p>
          </div>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden border-r border-border pr-3 lg:block">
            <ApiStatus compact />
          </div>
          <label className="hidden h-10 w-56 items-center gap-2 border border-border bg-surface px-3 text-muted xl:flex">
            <Search aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.8} />
            <span className="sr-only">Buscar</span>
            <input
              type="search"
              placeholder="Buscar"
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
            />
          </label>
          <ThemeToggle />
          <button
            type="button"
            className="relative grid size-10 place-items-center text-muted hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Notificações — em breve"
            title="Notificações — em breve"
          >
            <Bell aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            className="ml-1 flex h-11 items-center gap-2 px-1.5 text-muted hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Perfil — em breve"
            title="Perfil — em breve"
          >
            <span className="grid size-9 place-items-center rounded-full bg-accent text-xs font-bold text-white">DO</span>
            <ChevronDown aria-hidden="true" className="hidden size-3.5 sm:block" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );
}
