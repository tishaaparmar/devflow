// ── Backend DTO types ──────────────────────────────────────────────────
// All interfaces mirror the Spring Boot backend responses.

export type Role = "ADMIN" | "MANAGER" | "DEVELOPER" | "VIEWER";

/** UUID string returned by the backend */
export type EntityId = string;

// ── Auth ──
export interface AuthUser {
  id: EntityId;
  name: string;
  email: string;
  role: Role;
  organizationId?: EntityId;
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
}

export interface AuthResponse {
  id: EntityId;
  name: string;
  email: string;
  role: Role;
  organizationId?: EntityId | null;
  accessToken: string;
  tokenType: string;
}

export interface MeResponse {
  id: EntityId;
  name: string;
  email: string;
  role: Role;
  organizationId?: EntityId | null;
  tokenType: string;
}

// ── Organization ──
export interface Organization {
  id: EntityId;
  name: string;
  slug?: string;
  description?: string;
  memberCount?: number;
  projectCount?: number;
  plan?: string;
  createdAt?: string;
}

export interface CreateOrganizationRequest {
  name: string;
  description?: string;
}

// ── Team ──
export interface Team {
  id: EntityId;
  name: string;
  description?: string;
  organizationId: EntityId;
  memberCount?: number;
  createdAt?: string;
}

export interface CreateTeamRequest {
  name: string;
  description?: string;
  organizationId: EntityId;
}

// ── Project ──
export type ProjectStatus = "PLANNING" | "ACTIVE" | "ON_HOLD" | "COMPLETED";

export interface Project {
  id: EntityId;
  name: string;
  key?: string;
  description?: string;
  status: ProjectStatus;
  organizationId: EntityId;
  progress?: number;
  lead?: string;
  createdAt?: string;
}

export interface CreateProjectRequest {
  name: string;
  key?: string;
  description?: string;
  organizationId: EntityId;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
  status?: ProjectStatus;
}

// ── Sprint ──
export type SprintStatus = "PLANNED" | "ACTIVE" | "COMPLETED";

export interface Sprint {
  id: EntityId;
  name: string;
  goal?: string;
  status: SprintStatus;
  projectId: EntityId;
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
  projectId: EntityId;
  startDate?: string;
  endDate?: string;
}

// ── Task ──
export type TaskStatus = "TODO" | "IN_PROGRESS" | "CODE_REVIEW" | "TESTING" | "DONE";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface Task {
  id: EntityId;
  key?: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  storyPoints?: number;
  sprintId: EntityId;
  assigneeId?: EntityId;
  assigneeName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  priority: TaskPriority;
  storyPoints?: number;
  sprintId: EntityId;
  assigneeId?: EntityId;
}

// ── Comment ──
export interface Comment {
  id: EntityId;
  content: string;
  authorId: EntityId;
  authorName?: string;
  taskId: EntityId;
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
