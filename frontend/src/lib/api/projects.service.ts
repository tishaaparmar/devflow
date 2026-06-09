// ── Projects API service ──
import { api } from "../api";
import type { Project, CreateProjectRequest, UpdateProjectRequest } from "../types";

export const projectsService = {
  create: (data: CreateProjectRequest) =>
    api.post<Project>("/projects", data).then((r) => r.data),

  getById: (id: number) =>
    api.get<Project>(`/projects/${id}`).then((r) => r.data),

  listByOrganization: (organizationId: number) =>
    api.get<Project[]>(`/projects/organization/${organizationId}`).then((r) => r.data),

  update: (id: number, data: UpdateProjectRequest) =>
    api.put<Project>(`/projects/${id}`, data).then((r) => r.data),

  archive: (id: number) =>
    api.patch<Project>(`/projects/${id}/archive`).then((r) => r.data),
};
