"use client";

import { useQuery } from "@tanstack/react-query";

import { getApiHealth } from "@/services/api/health";

type ApiStatusProps = {
  compact?: boolean;
};

export function ApiStatus({ compact = false }: ApiStatusProps) {
  const { isPending, isSuccess } = useQuery({
    queryKey: ["api-health"],
    queryFn: getApiHealth,
  });

  if (isPending) {
    return (
      <p className="text-[11px] text-muted" role="status">
        {compact ? "Conectando..." : "Verificando API..."}
      </p>
    );
  }

  return (
    <p
      className={`inline-flex items-center gap-1.5 ${compact ? "text-[11px]" : "text-sm"} font-medium ${
        isSuccess ? "text-success" : "text-danger"
      }`}
      role="status"
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          isSuccess ? "bg-success" : "bg-danger"
        }`}
      />
      {isSuccess ? "API online" : "API indisponível"}
    </p>
  );
}
