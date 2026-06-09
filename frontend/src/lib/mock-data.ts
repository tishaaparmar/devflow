// Sample project management data used as placeholder until backend is wired.
export type TaskStatus = "TODO" | "IN_PROGRESS" | "CODE_REVIEW" | "TESTING" | "DONE";
export type Priority = "Low" | "Medium" | "High" | "Urgent";

export interface Task {
  id: string;
  key: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
  points: number;
  assignee: { name: string; initials: string };
  description?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
  status: "Active" | "Planning" | "Paused" | "Done";
  progress: number;
  createdAt: string;
  lead: string;
}

export interface Sprint {
  id: string;
  name: string;
  goal: string;
  status: "Planned" | "Active" | "Completed";
  start: string;
  end: string;
  progress: number;
  points: { done: number; total: number };
}

export interface Organization {
  id: string;
  name: string;
  members: number;
  projects: number;
  plan: "Starter" | "Pro" | "Enterprise";
  createdAt: string;
}

export const ORGANIZATIONS: Organization[] = [
  { id: "o1", name: "Acme Co", members: 28, projects: 12, plan: "Pro", createdAt: "2024-04-12" },
  { id: "o2", name: "Northwind", members: 64, projects: 24, plan: "Enterprise", createdAt: "2023-11-02" },
  { id: "o3", name: "Helios", members: 9, projects: 4, plan: "Starter", createdAt: "2025-01-22" },
  { id: "o4", name: "Cobalt Labs", members: 17, projects: 8, plan: "Pro", createdAt: "2024-09-08" },
];

export const PROJECTS: Project[] = [
  { id: "p1", key: "DEV", name: "DevFlow Core", description: "Core platform: orgs, projects, sprints.", status: "Active", progress: 64, createdAt: "2025-02-10", lead: "Alex Kim" },
  { id: "p2", key: "MOB", name: "Mobile App", description: "iOS and Android clients.", status: "Active", progress: 32, createdAt: "2025-03-12", lead: "Priya Shah" },
  { id: "p3", key: "WEB", name: "Marketing Site", description: "Public website and docs.", status: "Planning", progress: 8, createdAt: "2026-01-15", lead: "Jordan Lee" },
  { id: "p4", key: "INF", name: "Infra Migration", description: "Move workloads to k8s.", status: "Paused", progress: 45, createdAt: "2024-12-01", lead: "Marcus Reed" },
  { id: "p5", key: "BIL", name: "Billing v2", description: "New invoicing engine.", status: "Done", progress: 100, createdAt: "2024-08-01", lead: "Sara Chen" },
];

export const SPRINTS: Sprint[] = [
  { id: "s1", name: "Sprint 14", goal: "Ship onboarding redesign", status: "Active", start: "2026-05-26", end: "2026-06-09", progress: 64, points: { done: 32, total: 50 } },
  { id: "s2", name: "Sprint 13", goal: "Performance and a11y", status: "Completed", start: "2026-05-12", end: "2026-05-26", progress: 100, points: { done: 48, total: 48 } },
  { id: "s3", name: "Sprint 15", goal: "Roles & permissions", status: "Planned", start: "2026-06-09", end: "2026-06-23", progress: 0, points: { done: 0, total: 56 } },
];

const PEOPLE = [
  { name: "Alex Kim", initials: "AK" },
  { name: "Priya Shah", initials: "PS" },
  { name: "Jordan Lee", initials: "JL" },
  { name: "Sara Chen", initials: "SC" },
  { name: "Marcus Reed", initials: "MR" },
];

const TITLES = [
  "Add dark mode toggle",
  "Refactor auth flow",
  "Implement Kanban drag and drop",
  "Sprint velocity chart",
  "Notification settings page",
  "Comments thread API",
  "Role based access control",
  "Org member invites",
  "Mobile push notifications",
  "Audit log export",
  "Bulk task actions",
  "Keyboard shortcuts overlay",
];

const PRIO: Priority[] = ["Low", "Medium", "High", "Urgent"];
const STATUSES: TaskStatus[] = ["TODO", "IN_PROGRESS", "CODE_REVIEW", "TESTING", "DONE"];

export const TASKS: Task[] = TITLES.map((title, i) => ({
  id: `t${i + 1}`,
  key: `DEV-${170 + i}`,
  title,
  status: STATUSES[i % STATUSES.length],
  priority: PRIO[i % PRIO.length],
  points: [1, 2, 3, 5, 8][i % 5],
  assignee: PEOPLE[i % PEOPLE.length],
  description:
    "Detailed acceptance criteria and context for the task. Includes scope, edge cases, and links to design references.",
  createdAt: "2026-06-01",
}));

export const COMMENTS = [
  { id: "c1", author: "Alex Kim", initials: "AK", time: "2h", body: "Looks great — can we ship once QA passes regression?" },
  { id: "c2", author: "Priya Shah", initials: "PS", time: "1d", body: "Nice work on the drag handles. Feels much snappier." },
  { id: "c3", author: "Jordan Lee", initials: "JL", time: "3d", body: "Tagging @sara for a final review." },
];
