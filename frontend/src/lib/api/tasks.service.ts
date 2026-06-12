// ── Tasks API service ──
import { api, unwrap, type ApiResponse } from "../api";
import type { Task, CreateTaskRequest, TaskStatus, EntityId } from "../types";

export const tasksService = {
  create: (data: CreateTaskRequest): Promise<Task> =>
    api.post<ApiResponse<Task>>("/tasks", data).then(unwrap),

  listBySprint: (sprintId: EntityId): Promise<Task[]> =>
    api.get<ApiResponse<Task[]>>(`/tasks/sprint/${sprintId}`).then(unwrap),

  listByAssignee: (userId: EntityId): Promise<Task[]> =>
    api.get<ApiResponse<Task[]>>(`/tasks/assignee/${userId}`).then(unwrap),

  updateStatus: (id: EntityId, status: TaskStatus): Promise<Task> =>
    api.patch<ApiResponse<Task>>(`/tasks/${id}/status`, { status }).then(unwrap),

  assign: (id: EntityId, assigneeId: EntityId): Promise<Task> =>
    api.patch<ApiResponse<Task>>(`/tasks/${id}/assign`, { assigneeId }).then(unwrap),
};
