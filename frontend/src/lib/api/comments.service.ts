// ── Comments API service ──
import { api, unwrap, type ApiResponse } from "../api";
import type { Comment, CreateCommentRequest, EntityId } from "../types";

export const commentsService = {
  create: (taskId: EntityId, data: CreateCommentRequest): Promise<Comment> =>
    api.post<ApiResponse<Comment>>(`/tasks/${taskId}/comments`, data).then(unwrap),
};
