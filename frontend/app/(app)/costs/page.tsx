import type { Metadata } from "next";
import { WalletCards } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Custos" };

export default function CostsPage() {
  return <ModulePlaceholder icon={WalletCards} title="Custos" description="A visão de custos operacionais será desenvolvida aqui sem confundir faturamento com lucro." />;
}
