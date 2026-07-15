import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Visão geral",
};

const foundations = [
  { label: "Resultado operacional", note: "Dados financeiros consolidados" },
  { label: "Jornadas em andamento", note: "Monitoramento em tempo real" },
  { label: "Evolução de desempenho", note: "Comparativo entre períodos" },
  { label: "Eficiência da operação", note: "Indicadores de produtividade" },
];

const nextSteps = [
  { title: "Conectar fontes de dados", description: "Integrações serão disponibilizadas futuramente." },
  { title: "Configurar metas", description: "Objetivos operacionais entrarão em uma próxima etapa." },
  { title: "Acompanhar a operação", description: "A estrutura já está preparada para os módulos." },
];

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Central de operação"
        title="Visão geral"
        description="Acompanhe os principais indicadores da operação, desempenho das rotas e evolução dos resultados."
        action={<Badge>Estrutura visual</Badge>}
      />

      <section
        aria-label="Indicadores futuros"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {foundations.map(({ label, note }) => (
          <Card key={label} className="flex min-h-40 flex-col">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13px] font-semibold text-foreground">{label}</p>
              <Badge>Em breve</Badge>
            </div>
            <p className="mt-5 text-2xl font-bold leading-none text-foreground">—</p>
            <p className="mt-auto border-t border-border pt-3 text-xs text-muted">{note}</p>
          </Card>
        ))}
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(300px,0.8fr)]">
        <Card className="min-h-[350px] overflow-hidden [padding:0]">
          <div className="flex min-h-[78px] flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">Desempenho operacional</h2>
              <p className="mt-1 text-xs text-muted">Área preparada para a evolução dos resultados.</p>
            </div>
            <span className="border border-border bg-surface px-3 py-2 text-xs text-muted">
              Período será configurável
            </span>
          </div>
          <div className="grid h-[270px] grid-cols-[32px_1fr] gap-3 p-5" aria-hidden="true">
            <div className="flex flex-col justify-between py-1 text-[10px] text-muted">
              <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
            </div>
            <div className="relative flex items-end gap-2 border-b border-l border-border px-3 pt-3">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-3">
                {[0, 1, 2, 3].map((line) => <span key={line} className="block border-t border-dashed border-border" />)}
              </div>
              {[35, 45, 40, 55, 50, 66, 60, 75, 70, 78, 72, 82].map((height, index) => (
                <div key={index} className="relative z-10 flex h-full flex-1 items-end">
                  <div className="w-full bg-accent/25 dark:bg-accent/35" style={{ height: `${height}%` }} />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="min-h-[350px] overflow-hidden [padding:0]">
          <div className="min-h-[78px] border-b border-border p-5">
            <h2 className="text-base font-semibold text-foreground">Próximos passos</h2>
            <p className="mt-1 text-xs text-muted">Estrutura prevista para a evolução da plataforma.</p>
          </div>
          <div className="divide-y divide-border">
            {nextSteps.map(({ title, description }, index) => (
              <div key={title} className="flex min-h-[86px] items-center gap-3 px-5 py-4">
                <span className="grid size-7 shrink-0 place-items-center border border-border bg-surface-subtle text-xs font-semibold text-muted">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="mt-4 overflow-hidden [padding:0]">
        <div className="border-b border-border p-5">
          <h2 className="text-base font-semibold text-foreground">Atividade recente</h2>
          <p className="mt-1 text-xs text-muted">Últimos eventos registrados na plataforma.</p>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-[150px_1fr_1.5fr_130px] border-b border-border bg-surface-subtle px-5 py-3 text-[11px] font-bold tracking-wide text-muted uppercase">
              <span>Data/Hora</span><span>Evento</span><span>Descrição</span><span>Categoria</span>
            </div>
            <div className="grid min-h-20 grid-cols-[150px_1fr_1.5fr_130px] items-center px-5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-3 w-48" />
              <Badge>Sem registros</Badge>
            </div>
          </div>
        </div>
      </Card>
    </PageContainer>
  );
}
