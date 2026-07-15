import type { LucideIcon } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";

type ModulePlaceholderProps = {
  description: string;
  icon: LucideIcon;
  title: string;
};

export function ModulePlaceholder({
  description,
  icon,
  title,
}: ModulePlaceholderProps) {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Área operacional"
        title={title}
        description={description}
      />
      <EmptyState
        icon={icon}
        title={`${title} — módulo preparado`}
        description="A estrutura desta área está disponível. Dados e ações operacionais serão incorporados em uma etapa futura."
      />
    </PageContainer>
  );
}
