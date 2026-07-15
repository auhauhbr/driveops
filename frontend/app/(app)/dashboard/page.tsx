import type { Metadata } from "next";

import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { dashboardMock } from "@/data/dashboard-mock";

export const metadata: Metadata = { title: "Visão geral" };

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Central de operação"
        title="Visão geral"
        description="Acompanhe seus resultados, custos e desempenho operacional."
        action={
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted sm:block">{dashboardMock.dateLabel}</span>
            <select
              aria-label="Selecionar período"
              defaultValue="today"
              className="h-10 border border-border bg-surface px-3 text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <option value="today">Hoje</option>
              <option value="week">Esta semana</option>
              <option value="month">Este mês</option>
            </select>
          </div>
        }
      />
      <DashboardOverview />
    </PageContainer>
  );
}
