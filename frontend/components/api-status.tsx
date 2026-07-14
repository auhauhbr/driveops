"use client";

import { useQuery } from "@tanstack/react-query";

import { getApiHealth } from "@/services/api/health";

export function ApiStatus() {
  const { isPending, isSuccess } = useQuery({
    queryKey: ["api-health"],
    queryFn: getApiHealth,
  });

  if (isPending) {
    return (
      <p className="text-sm text-zinc-500" role="status">
        Verificando API...
      </p>
    );
  }

  return (
    <p
      className={`inline-flex items-center gap-2 text-sm font-medium ${
        isSuccess ? "text-emerald-700" : "text-red-700"
      }`}
      role="status"
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${
          isSuccess ? "bg-emerald-500" : "bg-red-500"
        }`}
      />
      {isSuccess ? "API online" : "API indisponível"}
    </p>
  );
}
