// ── Role-Based Access Control ──────────────────────────────────────────
// Single source of truth for what each role can do.

import type { Role } from "./types";

// ── Permission checks ──
export const canCreateOrganization = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canDeleteOrganization = (role: Role) => role === "ADMIN";
export const canCreateTeam = (role: Role) => role === "ADMIN";
export const canDeleteTeam = (role: Role) => role === "ADMIN";
export const canCreateProject = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canEditProject = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canArchiveProject = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canCreateSprint = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canStartSprint = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canCompleteSprint = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canCreateTask = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canAssignTask = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canUpdateTaskStatus = (role: Role) => role !== "VIEWER";
export const canAddComment = (role: Role) => role !== "VIEWER";
export const canDeleteAnything = (role: Role) => role === "ADMIN";
export const canManageRoles = (role: Role) => role === "ADMIN";
export const canViewAllTasks = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canViewTeams = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canViewOrganizations = (role: Role) => role === "ADMIN";
export const canViewUsers = (role: Role) => role === "ADMIN";
export const canViewSettings = (role: Role) => role === "ADMIN";
export const canViewAnalytics = (role: Role) => role === "ADMIN" || role === "MANAGER";
export const canViewReports = (role: Role) => role === "VIEWER";

// ── Sidebar menu per role ──
export interface SidebarItem {
  to: string;
  icon: string; // Lucide icon name — resolved in component
  label: string;
}

export function getSidebarItems(role: Role): SidebarItem[] {
  switch (role) {
    case "ADMIN":
      return [
        { to: "/dashboard", icon: "LayoutDashboard", label: "Dashboard" },
        { to: "/organizations", icon: "Building2", label: "Organizations" },
        { to: "/teams", icon: "Users", label: "Teams" },
        { to: "/projects", icon: "Boxes", label: "Projects" },
        { to: "/sprints", icon: "GitBranch", label: "Sprints" },
        { to: "/tasks", icon: "KanbanSquare", label: "Tasks" },
        { to: "/members", icon: "UserCog", label: "Members" },
        { to: "/settings", icon: "Settings", label: "Settings" },
      ];
    case "MANAGER":
      return [
        { to: "/dashboard", icon: "LayoutDashboard", label: "Dashboard" },
        { to: "/teams", icon: "Users", label: "Teams" },
        { to: "/projects", icon: "Boxes", label: "Projects" },
        { to: "/sprints", icon: "GitBranch", label: "Sprints" },
        { to: "/tasks", icon: "KanbanSquare", label: "Tasks" },
      ];
    case "DEVELOPER":
      return [
        { to: "/dashboard", icon: "LayoutDashboard", label: "Dashboard" },
        { to: "/tasks", icon: "KanbanSquare", label: "My Tasks" },
        { to: "/sprints", icon: "GitBranch", label: "Current Sprint" },
        { to: "/projects", icon: "Boxes", label: "Projects" },
      ];
    case "VIEWER":
      return [
        { to: "/dashboard", icon: "LayoutDashboard", label: "Dashboard" },
        { to: "/projects", icon: "Boxes", label: "Projects" },
        { to: "/reports", icon: "BarChart3", label: "Reports" },
      ];
  }
}
