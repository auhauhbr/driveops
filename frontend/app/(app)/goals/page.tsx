import type { Metadata } from "next";
import { Target } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Metas" };

export default function GoalsPage() {
  return <ModulePlaceholder icon={Target} title="Metas" description="O acompanhamento de objetivos ficará disponível quando as regras de negócio forem implementadas." />;
}
