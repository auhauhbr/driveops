"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    document.documentElement.style.colorScheme = nextIsDark ? "dark" : "light";
    localStorage.setItem("driveops-theme", nextIsDark ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid size-10 place-items-center text-muted transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label="Alternar entre modo claro e escuro"
      title="Alternar tema"
    >
      <Moon aria-hidden="true" className="size-[18px] dark:hidden" strokeWidth={1.8} />
      <Sun aria-hidden="true" className="hidden size-[18px] dark:block" strokeWidth={1.8} />
    </button>
  );
}
