import { ArrowUpRight, Clock3 } from "lucide-react";

import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { dashboardMock } from "@/data/dashboard-mock";

export function DashboardOverview() {
  const { comparison, goal, insights, journey, metrics, operational, performance, recentActivity } = dashboardMock;

  return (
    <>
      <Card className="mb-4 border-l-4 border-l-accent p-0">
        <div className="grid divide-y divide-border lg:grid-cols-[1.3fr_repeat(4,1fr)] lg:divide-x lg:divide-y-0">
          <div className="flex items-center gap-4 p-5">
            <span className="grid size-10 shrink-0 place-items-center bg-accent-soft text-accent-strong">
              <Clock3 aria-hidden="true" className="size-5" strokeWidth={1.8} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-semibold text-foreground">Jornada atual</h2>
                <Badge tone="success">{journey.status}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted">Iniciada hoje às {journey.startedAt}</p>
            </div>
          </div>
          {[["Duração", journey.duration], ["Corridas", String(journey.rides)], ["Distância", journey.distance], ["Status", "Operação ativa"]].map(([label, value]) => (
            <div key={label} className="px-5 py-4 lg:py-5">
              <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">{label}</p>
              <p className="mt-1.5 text-sm font-bold text-foreground">{value}</p>
            </div>
          ))}
        </div>
      </Card>

      <section aria-label="Indicadores principais" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.id} className="min-h-36">
            <p className="text-xs font-semibold text-muted">{metric.label}</p>
            <p className="mt-4 text-2xl font-bold tracking-tight text-foreground">{metric.value}</p>
            <p className={`mt-3 text-xs ${metric.trend === "positive" ? "font-semibold text-success" : "text-muted"}`}>{metric.detail}</p>
          </Card>
        ))}
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,0.7fr)]">
        <Card className="overflow-hidden p-0">
          <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">Faturamento acumulado por hora</h2>
              <p className="mt-1 text-xs text-muted">Comparação com a média das últimas terças-feiras.</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted" aria-label="Legenda do gráfico">
              <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-accent" />Hoje</span>
              <span className="flex items-center gap-2"><i className="h-px w-5 border-t border-dashed border-muted" />Média</span>
            </div>
          </div>
          <div className="p-4 sm:p-5"><PerformanceChart data={performance} /></div>
          <div className="grid border-t border-border bg-surface-subtle sm:grid-cols-3 sm:divide-x sm:divide-border">
            <Comparison label="Hoje" value={comparison.current} />
            <Comparison label="Média histórica" value={comparison.average} />
            <Comparison label="Diferença" value={comparison.difference} positive />
          </div>
        </Card>

        <Card className="flex flex-col">
          <div className="border-b border-border pb-4">
            <p className="text-[11px] font-bold tracking-wide text-accent-strong uppercase">Meta diária</p>
            <h2 className="mt-2 text-base font-semibold text-foreground">Progresso de faturamento</h2>
          </div>
          <div className="py-6">
            <p className="text-3xl font-bold tracking-tight text-foreground">{goal.progress}%</p>
            <p className="mt-1 text-xs text-muted">{goal.current} de {goal.target}</p>
            <div className="mt-5 h-2 w-full bg-accent-soft" role="progressbar" aria-label="Progresso da meta diária" aria-valuemin={0} aria-valuemax={100} aria-valuenow={goal.progress}>
              <div className="h-full bg-accent" style={{ width: `${goal.progress}%` }} />
            </div>
          </div>
          <div className="mt-auto border-t border-border pt-4">
            <p className="text-xs text-muted">Valor restante</p>
            <p className="mt-1 text-lg font-bold text-foreground">{goal.remaining}</p>
          </div>
        </Card>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(340px,0.62fr)]">
        <Card className="p-0">
          <SectionHeading title="Resumo operacional" description="Indicadores consolidados da jornada atual." />
          <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-3 xl:grid-cols-5 xl:divide-y-0">
            {operational.map((item) => (
              <div key={item.label} className="min-h-24 p-4">
                <p className="text-[11px] font-semibold text-muted">{item.label}</p>
                <p className="mt-3 text-base font-bold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-0">
          <SectionHeading title="Insights operacionais" description="Análises simuladas com base no desempenho." />
          <div className="divide-y divide-border">
            {insights.map((insight) => (
              <div key={insight.id} className="flex gap-3 p-4">
                <ArrowUpRight aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${insight.tone === "positive" ? "text-success" : "text-accent"}`} strokeWidth={1.8} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{insight.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="mt-4 overflow-hidden p-0">
        <SectionHeading title="Atividade recente" description="Últimos registros da jornada atual." />
        <div className="hidden md:block">
          <div className="grid grid-cols-[90px_1.1fr_1.5fr_130px_110px] border-y border-border bg-surface-subtle px-5 py-3 text-[11px] font-bold tracking-wide text-muted uppercase">
            <span>Horário</span><span>Evento</span><span>Descrição</span><span>Categoria</span><span className="text-right">Valor</span>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="grid min-h-16 grid-cols-[90px_1.1fr_1.5fr_130px_110px] items-center px-5 text-sm hover:bg-surface-subtle">
                <time className="font-mono text-xs text-muted">{activity.time}</time>
                <span className="font-semibold text-foreground">{activity.event}</span>
                <span className="text-muted">{activity.description}</span>
                <span className="text-xs text-muted">{activity.category}</span>
                <span className="text-right font-semibold text-foreground">{activity.value ?? "—"}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="divide-y divide-border md:hidden">
          {recentActivity.map((activity) => (
            <article key={activity.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div><p className="text-sm font-semibold text-foreground">{activity.event}</p><p className="mt-1 text-xs text-muted">{activity.description}</p></div>
                <time className="font-mono text-xs text-muted">{activity.time}</time>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
                <span className="text-muted">{activity.category}</span><span className="font-semibold text-foreground">{activity.value ?? "Sem valor"}</span>
              </div>
            </article>
          ))}
        </div>
      </Card>
    </>
  );
}

function Comparison({ label, positive = false, value }: { label: string; positive?: boolean; value: string }) {
  return <div className="px-5 py-4"><p className="text-[11px] text-muted">{label}</p><p className={`mt-1 text-sm font-bold ${positive ? "text-success" : "text-foreground"}`}>{value}</p></div>;
}

function SectionHeading({ description, title }: { description: string; title: string }) {
  return <div className="p-5"><h2 className="text-base font-semibold text-foreground">{title}</h2><p className="mt-1 text-xs text-muted">{description}</p></div>;
}
