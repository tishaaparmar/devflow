// ── Backend DTO types ──────────────────────────────────────────────────
// All interfaces mirror the Spring Boot backend responses.

export type Role = "ADMIN" | "MANAGER" | "DEVELOPER" | "VIEWER";

// ── Auth ──
export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  organizationId?: number;
  avatar?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
}

// ── Organization ──
export interface Organization {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  memberCount?: number;
  projectCount?: number;
  createdAt?: string;
}

export interface CreateOrganizationRequest {
  name: string;
  description?: string;
}

// ── Team ──
export interface Team {
  id: number;
  name: string;
  description?: string;
  organizationId: number;
  memberCount?: number;
  createdAt?: string;
}

export interface CreateTeamRequest {
  name: string;
  description?: string;
  organizationId: number;
}

// ── Project ──
export type ProjectStatus = "PLANNING" | "ACTIVE" | "ON_HOLD" | "COMPLETED";

export interface Project {
  id: number;
  name: string;
  key?: string;
  description?: string;
  status: ProjectStatus;
  organizationId: number;
  progress?: number;
  lead?: string;
  createdAt?: string;
}

export interface CreateProjectRequest {
  name: string;
  key?: string;
  description?: string;
  organizationId: number;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
  status?: ProjectStatus;
}

// ── Sprint ──
export type SprintStatus = "PLANNED" | "ACTIVE" | "COMPLETED";

export interface Sprint {
  id: number;
  name: string;
  goal?: string;
  status: SprintStatus;
  projectId: number;
  startDate?: string;
  endDate?: string;
  progress?: number;
  totalPoints?: number;
  completedPoints?: number;
  createdAt?: string;
}

export interface CreateSprintRequest {
  name: string;
  goal?: string;
  projectId: number;
  startDate?: string;
  endDate?: string;
}

// ── Task ──
export type TaskStatus = "TODO" | "IN_PROGRESS" | "CODE_REVIEW" | "TESTING" | "DONE";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface Task {
  id: number;
  key?: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  storyPoints?: number;
  sprintId: number;
  assigneeId?: number;
  assigneeName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  priority: TaskPriority;
  storyPoints?: number;
  sprintId: number;
  assigneeId?: number;
}

// ── Comment ──
export interface Comment {
  id: number;
  content: string;
  authorId: number;
  authorName?: string;
  taskId: number;
  createdAt?: string;
}

export interface CreateCommentRequest {
  content: string;
}

// ── Task workflow transitions ──
export const VALID_TRANSITIONS: Record<TaskStatus, TaskStatus[]> = {
  TODO: ["IN_PROGRESS"],
  IN_PROGRESS: ["CODE_REVIEW"],
  CODE_REVIEW: ["TESTING", "IN_PROGRESS"], // rollback supported
  TESTING: ["DONE"],
  DONE: [],
};
