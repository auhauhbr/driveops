import type { Metadata } from "next";
import { BarChart3 } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return <ModulePlaceholder icon={BarChart3} title="Analytics" description="Análises e padrões históricos ocuparão este espaço em etapas posteriores." />;
}
