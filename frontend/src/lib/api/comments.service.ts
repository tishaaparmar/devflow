// ── Comments API service ──
import { api } from "../api";
import type { Comment, CreateCommentRequest } from "../types";

export const commentsService = {
  create: (taskId: number, data: CreateCommentRequest) =>
    api.post<Comment>(`/tasks/${taskId}/comments`, data).then((r) => r.data),
};
