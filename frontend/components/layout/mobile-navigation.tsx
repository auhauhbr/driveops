"use client";

import { BarChart3, CarFront, Gauge, Map, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

const mobileItems = [
  { href: "/dashboard", icon: Gauge, label: "Home" },
  { href: "/map", icon: Map, label: "Mapa" },
  { href: "/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/settings", icon: Settings, label: "Perfil" },
];

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 items-end">
        {mobileItems.slice(0, 2).map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 text-[10px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isActive ? "text-accent-strong" : "text-muted",
              )}
            >
              <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}

        <button
          type="button"
          disabled
          aria-label="Registrar corrida — disponível em etapa futura"
          className="mx-auto -mt-5 flex size-14 flex-col items-center justify-center bg-accent text-white shadow-md ring-4 ring-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          title="Registrar corrida — em breve"
        >
          <CarFront aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          <span className="mt-0.5 text-[9px] font-bold">Corrida</span>
        </button>

        {mobileItems.slice(2).map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 text-[10px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isActive ? "text-accent-strong" : "text-muted",
              )}
            >
              <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
