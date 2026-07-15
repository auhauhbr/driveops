import type { Metadata } from "next";
import { Settings } from "lucide-react";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const metadata: Metadata = { title: "Configurações" };

export default function SettingsPage() {
  return <ModulePlaceholder icon={Settings} title="Configurações" description="Preferências de perfil, veículo e operação serão organizadas neste módulo futuramente." />;
}
