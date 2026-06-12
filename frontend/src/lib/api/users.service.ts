import { api, unwrap, type ApiResponse } from "../api";
import type { EntityId } from "../types";

export interface UserResponse {
  id: EntityId;
  name: string;
  email: string;
  role: string;
  organizationId: EntityId;
}

export const usersService = {
  listByOrganization: (organizationId: EntityId): Promise<UserResponse[]> =>
    api.get<ApiResponse<UserResponse[]>>(`/users/organization/${organizationId}`).then(unwrap),
};
