// ── Sprints API service ──
import { api } from "../api";
import type { Sprint, CreateSprintRequest } from "../types";

export const sprintsService = {
  create: (data: CreateSprintRequest) =>
    api.post<Sprint>("/sprints", data).then((r) => r.data),

  listByProject: (projectId: number) =>
    api.get<Sprint[]>(`/sprints/project/${projectId}`).then((r) => r.data),

  start: (id: number) =>
    api.patch<Sprint>(`/sprints/${id}/start`).then((r) => r.data),

  complete: (id: number) =>
    api.patch<Sprint>(`/sprints/${id}/complete`).then((r) => r.data),
};
