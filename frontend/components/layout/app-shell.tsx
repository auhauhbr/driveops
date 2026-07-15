import type { ReactNode } from "react";

import { MobileNavigation } from "./mobile-navigation";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="min-h-screen lg:pl-[270px]">
        <Topbar />
        <main className="pb-24 lg:pb-0">{children}</main>
      </div>
      <MobileNavigation />
    </div>
  );
}
