"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { PerformancePoint } from "@/data/dashboard-mock";

type PerformanceChartProps = { data: readonly PerformancePoint[] };

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);

export function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <div className="h-[280px] w-full sm:h-[320px]" aria-label="Gráfico de faturamento acumulado por hora">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={[...data]} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="hour" tick={{ fill: "var(--muted)", fontSize: 12 }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={formatCurrency} tick={{ fill: "var(--muted)", fontSize: 11 }} tickLine={false} axisLine={false} width={68} />
          <Tooltip
            formatter={(value, name) => [formatCurrency(Number(value)), name === "revenue" ? "Hoje" : "Média histórica"]}
            contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 0, color: "var(--foreground)", fontSize: 12 }}
            labelStyle={{ color: "var(--muted)", marginBottom: 6 }}
          />
          <Line type="monotone" dataKey="average" stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="5 5" dot={false} activeDot={{ r: 3 }} />
          <Line type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
