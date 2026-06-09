import { api } from "../api";
import type { Organization, CreateOrganizationRequest, EntityId } from "../types";
import type { ApiResponse } from "./auth.service";

function unwrap<T>(response: { data: ApiResponse<T> }): T {
  return response.data.data;
}

export const organizationsService = {
  create: (data: CreateOrganizationRequest): Promise<Organization> =>
    api.post<ApiResponse<Organization>>("/organizations", data).then(unwrap),

  list: (): Promise<Organization[]> =>
    api.get<ApiResponse<Organization[]>>("/organizations").then(unwrap),

  getById: (id: EntityId): Promise<Organization> =>
    api.get<ApiResponse<Organization>>(`/organizations/${id}`).then(unwrap),

  delete: (id: EntityId): Promise<string> =>
    api.delete<ApiResponse<string>>(`/organizations/${id}`).then(unwrap),

  assignUser: (userId: EntityId, organizationId: EntityId): Promise<string> =>
    api
      .put<ApiResponse<string>>(`/users/${userId}/organization/${organizationId}`)
      .then(unwrap),
};
