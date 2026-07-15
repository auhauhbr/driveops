import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";

import { Card } from "./card";

type EmptyStateProps = {
  description: string;
  icon?: LucideIcon;
  title: string;
};

export function EmptyState({
  description,
  icon: Icon = Inbox,
  title,
}: EmptyStateProps) {
  return (
    <Card className="flex min-h-56 flex-col items-center justify-center text-center">
      <span className="mb-4 grid size-11 place-items-center bg-accent text-white">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{description}</p>
    </Card>
  );
}
