import type { Metadata } from "next";
import { Map } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Mapa" };

export default function MapPage() {
  return <ModulePlaceholder icon={Map} title="Mapa" description="A leitura geográfica da operação será construída aqui em uma etapa futura." />;
}
