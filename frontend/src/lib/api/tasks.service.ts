// ── Tasks API service ──
import { api } from "../api";
import type { Task, CreateTaskRequest, TaskStatus } from "../types";

export const tasksService = {
  create: (data: CreateTaskRequest) =>
    api.post<Task>("/tasks", data).then((r) => r.data),

  listBySprint: (sprintId: number) =>
    api.get<Task[]>(`/tasks/sprint/${sprintId}`).then((r) => r.data),

  listByAssignee: (userId: number) =>
    api.get<Task[]>(`/tasks/assignee/${userId}`).then((r) => r.data),

  updateStatus: (id: number, status: TaskStatus) =>
    api.patch<Task>(`/tasks/${id}/status`, { status }).then((r) => r.data),

  assign: (id: number, assigneeId: number) =>
    api.patch<Task>(`/tasks/${id}/assign`, { assigneeId }).then((r) => r.data),
};
