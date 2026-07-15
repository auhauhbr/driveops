export type DashboardMetric = {
  id: string;
  label: string;
  value: string;
  detail: string;
  trend: "positive" | "neutral";
};

export type PerformancePoint = { hour: string; revenue: number; average: number };
export type OperationalItem = { label: string; value: string };
export type Insight = { id: string; title: string; description: string; tone: "positive" | "informative" };
export type RecentActivity = {
  id: string;
  time: string;
  event: string;
  description: string;
  category: "Operação" | "Corrida" | "Combustível";
  value?: string;
};

export const dashboardMock = {
  dateLabel: "Terça-feira, 14 de julho de 2026",
  journey: { status: "Em andamento", startedAt: "08:12", duration: "05h 42min", rides: 9, distance: "127,4 km" },
  metrics: [
    { id: "revenue", label: "Faturamento hoje", value: "R$ 286,40", detail: "+12,8% em relação à média", trend: "positive" },
    { id: "profit", label: "Lucro estimado", value: "R$ 198,70", detail: "69,4% do faturamento", trend: "neutral" },
    { id: "hourly", label: "Ganho por hora", value: "R$ 50,25/h", detail: "+8,3% sobre a média semanal", trend: "positive" },
    { id: "cost", label: "Custo operacional", value: "R$ 87,70", detail: "R$ 0,69 por quilômetro", trend: "neutral" },
  ] satisfies DashboardMetric[],
  performance: [
    { hour: "08h", revenue: 0, average: 0 },
    { hour: "09h", revenue: 32.8, average: 27.4 },
    { hour: "10h", revenue: 71.2, average: 64.1 },
    { hour: "11h", revenue: 118.5, average: 102.6 },
    { hour: "12h", revenue: 174.9, average: 149.8 },
    { hour: "13h", revenue: 231.3, average: 205.2 },
    { hour: "14h", revenue: 286.4, average: 253.9 },
  ] satisfies PerformancePoint[],
  comparison: { current: "R$ 286,40", average: "R$ 253,90", difference: "+12,8%" },
  goal: { target: "R$ 350,00", current: "R$ 286,40", progress: 81.8, remaining: "R$ 63,60" },
  operational: [
    { label: "Corridas", value: "9" },
    { label: "Distância", value: "127,4 km" },
    { label: "Ticket médio", value: "R$ 31,82" },
    { label: "Duração média", value: "22 min" },
    { label: "Faturamento por km", value: "R$ 2,25" },
  ] satisfies OperationalItem[],
  insights: [
    { id: "hourly-performance", title: "Ganho por hora acima da média", description: "Seu ganho por hora está 8,3% acima da média semanal.", tone: "positive" },
    { id: "best-period", title: "Melhor período do dia", description: "O intervalo entre 11h e 13h apresentou o melhor retorno de hoje.", tone: "informative" },
    { id: "cost-control", title: "Custo sob controle", description: "O custo por quilômetro está dentro da média dos últimos 30 dias.", tone: "informative" },
  ] satisfies Insight[],
  recentActivity: [
    { id: "journey-started", time: "08:12", event: "Jornada iniciada", description: "Jornada atual iniciada", category: "Operação" },
    { id: "ride-boa-viagem", time: "09:03", event: "Corrida registrada", description: "Boa Viagem → Recife Antigo", category: "Corrida", value: "R$ 28,40" },
    { id: "fuel-stop", time: "10:41", event: "Abastecimento registrado", description: "12,4 litros", category: "Combustível", value: "R$ 74,28" },
    { id: "ride-pina", time: "11:26", event: "Corrida registrada", description: "Pina → Imbiribeira", category: "Corrida", value: "R$ 34,70" },
  ] satisfies RecentActivity[],
} as const;
