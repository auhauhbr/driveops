import { apiRequest } from "./client";

export type HealthResponse = {
  status: string;
};

export function getApiHealth() {
  return apiRequest<HealthResponse>("/api/health");
}
