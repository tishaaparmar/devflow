// ── Organizations API service ──
import { api } from "../api";
import type { Organization, CreateOrganizationRequest } from "../types";

export const organizationsService = {
  create: (data: CreateOrganizationRequest) =>
    api.post<Organization>("/organizations", data).then((r) => r.data),

  list: () =>
    api.get<Organization[]>("/organizations").then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/organizations/${id}`).then((r) => r.data),

  assignUser: (userId: number, organizationId: number) =>
    api.put(`/users/${userId}/organization/${organizationId}`).then((r) => r.data),
};
