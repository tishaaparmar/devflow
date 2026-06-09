// ── Teams API service ──
import { api } from "../api";
import type { Team, CreateTeamRequest } from "../types";

export const teamsService = {
  create: (data: CreateTeamRequest) =>
    api.post<Team>("/teams", data).then((r) => r.data),

  listByOrganization: (organizationId: number) =>
    api.get<Team[]>(`/teams/organization/${organizationId}`).then((r) => r.data),

  delete: (teamId: number) =>
    api.delete(`/teams/${teamId}`).then((r) => r.data),
};
