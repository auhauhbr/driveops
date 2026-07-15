import { CircleAlert } from "lucide-react";

import { Card } from "./card";

type ErrorStateProps = {
  description?: string;
  title?: string;
};

export function ErrorState({
  description = "Não foi possível carregar este conteúdo. Tente novamente em instantes.",
  title = "Algo não saiu como esperado",
}: ErrorStateProps) {
  return (
    <Card className="border-red-200 bg-red-50 dark:border-red-950 dark:bg-red-950/20">
      <div className="flex gap-3">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-5 text-danger" />
        <div>
          <h2 className="font-semibold text-foreground">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        </div>
      </div>
    </Card>
  );
}
