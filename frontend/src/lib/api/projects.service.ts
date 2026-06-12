// ── Projects API service ──
import { api, unwrap, type ApiResponse } from "../api";
import type { Project, CreateProjectRequest, UpdateProjectRequest, EntityId } from "../types";

export const projectsService = {
  create: (data: CreateProjectRequest): Promise<Project> =>
    api.post<ApiResponse<Project>>("/projects", data).then(unwrap),

  getById: (id: EntityId): Promise<Project> =>
    api.get<ApiResponse<Project>>(`/projects/${id}`).then(unwrap),

  listByOrganization: (organizationId: EntityId): Promise<Project[]> =>
    api.get<ApiResponse<Project[]>>(`/projects/organization/${organizationId}`).then(unwrap),

  update: (id: EntityId, data: UpdateProjectRequest): Promise<Project> =>
    api.put<ApiResponse<Project>>(`/projects/${id}`, data).then(unwrap),

  archive: (id: EntityId): Promise<Project> =>
    api.patch<ApiResponse<Project>>(`/projects/${id}/archive`).then(unwrap),
};
