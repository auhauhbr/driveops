"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Brand } from "./brand";
import { mainNavigation, utilityNavigation } from "./navigation";
import { cn } from "@/lib/cn";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="grid size-10 place-items-center text-muted hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
        aria-label="Abrir menu de navegação"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 bg-black/55"
            onClick={() => setIsOpen(false)}
          />
          <aside
            id="mobile-navigation"
            aria-label="Menu de navegação"
            className="absolute inset-y-0 left-0 flex w-[min(86vw,320px)] flex-col border-r border-sidebar-border bg-sidebar shadow-2xl"
          >
            <div className="flex h-[88px] items-center justify-between border-b border-sidebar-border px-5">
              <Brand />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="grid size-10 place-items-center text-sidebar-text hover:bg-sidebar-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Fechar menu de navegação"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav className="space-y-1 px-3 py-5" aria-label="Navegação mobile completa">
              {[...mainNavigation, ...utilityNavigation].map(({ href, icon: Icon, label }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center gap-3 border-l-[3px] px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                      isActive
                        ? "border-l-blue-400 bg-sidebar-active text-white"
                        : "border-l-transparent text-sidebar-text hover:bg-sidebar-hover hover:text-white",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className={cn("size-4", isActive ? "text-blue-300" : "text-sidebar-muted")}
                      strokeWidth={1.8}
                    />
                    {label}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      ) : null}
    </>
  );
}
