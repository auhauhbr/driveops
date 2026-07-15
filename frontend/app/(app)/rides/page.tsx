import type { Metadata } from "next";
import { CarFront } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Corridas" };

export default function RidesPage() {
  return <ModulePlaceholder icon={CarFront} title="Corridas" description="O registro e o histórico de corridas serão adicionados sem comprometer a agilidade no mobile." />;
}
