import type { Metadata } from "next";
import { Route } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Jornada" };

export default function JourneyPage() {
  return <ModulePlaceholder icon={Route} title="Jornada" description="Acompanhe o tempo e o contexto da sua operação quando este módulo for ativado." />;
}
