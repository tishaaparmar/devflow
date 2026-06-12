// ── Teams API service ──
import { api, unwrap, type ApiResponse } from "../api";
import type { Team, CreateTeamRequest, EntityId } from "../types";

export const teamsService = {
  create: (data: CreateTeamRequest): Promise<Team> =>
    api.post<ApiResponse<Team>>("/teams", data).then(unwrap),

  listByOrganization: (organizationId: EntityId): Promise<Team[]> =>
    api.get<ApiResponse<Team[]>>(`/teams/organization/${organizationId}`).then(unwrap),

  delete: (teamId: EntityId): Promise<string> =>
    api.delete<ApiResponse<string>>(`/teams/${teamId}`).then(unwrap),
};
