// ── Sprints API service ──
import { api, unwrap, type ApiResponse } from "../api";
import type { Sprint, CreateSprintRequest, EntityId } from "../types";

export const sprintsService = {
  create: (data: CreateSprintRequest): Promise<Sprint> =>
    api.post<ApiResponse<Sprint>>("/sprints", data).then(unwrap),

  listByProject: (projectId: EntityId): Promise<Sprint[]> =>
    api.get<ApiResponse<Sprint[]>>(`/sprints/project/${projectId}`).then(unwrap),

  start: (id: EntityId): Promise<Sprint> =>
    api.patch<ApiResponse<Sprint>>(`/sprints/${id}/start`).then(unwrap),

  complete: (id: EntityId): Promise<Sprint> =>
    api.patch<ApiResponse<Sprint>>(`/sprints/${id}/complete`).then(unwrap),
};
