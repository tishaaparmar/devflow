import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { organizationsService } from "@/lib/api/organizations.service";
import { teamsService } from "@/lib/api/teams.service";
import { projectsService } from "@/lib/api/projects.service";
import { sprintsService } from "@/lib/api/sprints.service";
import { tasksService } from "@/lib/api/tasks.service";
import { commentsService } from "@/lib/api/comments.service";
import { usersService } from "@/lib/api/users.service";
import type {
  Organization,
  CreateOrganizationRequest,
  Team,
  CreateTeamRequest,
  Project,
  CreateProjectRequest,
  UpdateProjectRequest,
  Sprint,
  CreateSprintRequest,
  Task,
  CreateTaskRequest,
  TaskStatus,
  Comment,
  CreateCommentRequest,
  EntityId,
} from "@/lib/types";

// ── Organizations ──

export function useOrganizationsQuery() {
  return useQuery<Organization[]>({
    queryKey: ["organizations"],
    queryFn: () => organizationsService.list(),
  });
}

export function useCreateOrganizationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateOrganizationRequest) => organizationsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organization created successfully");
    },
    onError: () => {
      toast.error("Failed to create organization");
    },
  });
}

// ── Teams ──

export function useTeamsQuery(organizationId: EntityId | undefined) {
  return useQuery<Team[]>({
    queryKey: ["teams", organizationId],
    queryFn: () => teamsService.listByOrganization(organizationId!),
    enabled: Boolean(organizationId),
  });
}

export function useCreateTeamMutation(organizationId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CreateTeamRequest, "organizationId">) =>
      teamsService.create({ ...data, organizationId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teams", organizationId] });
      toast.success("Team created successfully");
    },
    onError: () => {
      toast.error("Failed to create team");
    },
  });
}

// ── Projects ──

export function useProjectsQuery(organizationId: EntityId | undefined) {
  return useQuery<Project[]>({
    queryKey: ["projects", organizationId],
    queryFn: () => projectsService.listByOrganization(organizationId!),
    enabled: Boolean(organizationId),
  });
}

export function useProjectQuery(projectId: EntityId | undefined) {
  return useQuery<Project>({
    queryKey: ["project", projectId],
    queryFn: () => projectsService.getById(projectId!),
    enabled: Boolean(projectId),
  });
}

export function useCreateProjectMutation(organizationId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CreateProjectRequest, "organizationId">) =>
      projectsService.create({ ...data, organizationId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects", organizationId] });
      toast.success("Project created successfully");
    },
    onError: () => {
      toast.error("Failed to create project");
    },
  });
}

export function useUpdateProjectMutation(projectId: EntityId, organizationId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateProjectRequest) => projectsService.update(projectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects", organizationId] });
      queryClient.invalidateQueries({ queryKey: ["project", projectId] });
      toast.success("Project updated successfully");
    },
    onError: () => {
      toast.error("Failed to update project");
    },
  });
}

export function useArchiveProjectMutation(projectId: EntityId, organizationId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => projectsService.archive(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects", organizationId] });
      queryClient.invalidateQueries({ queryKey: ["project", projectId] });
      toast.success("Project archived successfully");
    },
    onError: () => {
      toast.error("Failed to archive project");
    },
  });
}

// ── Sprints ──

export function useSprintsQuery(projectId: EntityId | undefined) {
  return useQuery<Sprint[]>({
    queryKey: ["sprints", projectId],
    queryFn: () => sprintsService.listByProject(projectId!),
    enabled: Boolean(projectId),
  });
}

export function useCreateSprintMutation(projectId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CreateSprintRequest, "projectId">) =>
      sprintsService.create({ ...data, projectId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sprints", projectId] });
      toast.success("Sprint created successfully");
    },
    onError: () => {
      toast.error("Failed to create sprint");
    },
  });
}

export function useStartSprintMutation(projectId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sprintId: EntityId) => sprintsService.start(sprintId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sprints", projectId] });
      toast.success("Sprint started");
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || "Failed to start sprint";
      toast.error(msg);
    },
  });
}

export function useCompleteSprintMutation(projectId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sprintId: EntityId) => sprintsService.complete(sprintId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sprints", projectId] });
      toast.success("Sprint completed");
    },
    onError: () => {
      toast.error("Failed to complete sprint");
    },
  });
}

// ── Tasks ──

export function useTasksQuery(sprintId: EntityId | undefined) {
  return useQuery<Task[]>({
    queryKey: ["tasks", sprintId],
    queryFn: () => tasksService.listBySprint(sprintId!),
    enabled: Boolean(sprintId),
  });
}

export function useAssigneeTasksQuery(userId: EntityId | undefined) {
  return useQuery<Task[]>({
    queryKey: ["assignee-tasks", userId],
    queryFn: () => tasksService.listByAssignee(userId!),
    enabled: Boolean(userId),
  });
}

export function useCreateTaskMutation(sprintId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CreateTaskRequest, "sprintId">) =>
      tasksService.create({ ...data, sprintId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", sprintId] });
      toast.success("Task created successfully");
    },
    onError: () => {
      toast.error("Failed to create task");
    },
  });
}

export function useUpdateTaskStatusMutation(sprintId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, status }: { taskId: EntityId; status: TaskStatus }) =>
      tasksService.updateStatus(taskId, status),
    onMutate: async ({ taskId, status }) => {
      // Cancel outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["tasks", sprintId] });

      // Snapshot the previous value
      const previousTasks = queryClient.getQueryData<Task[]>(["tasks", sprintId]);

      // Optimistically update the list cache
      if (previousTasks) {
        queryClient.setQueryData<Task[]>(
          ["tasks", sprintId],
          previousTasks.map((t) => (t.id === taskId ? { ...t, status } : t))
        );
      }

      // Return context containing previous tasks
      return { previousTasks };
    },
    onError: (err: any, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks", sprintId], context.previousTasks);
      }
      const msg = err?.response?.data?.message || "Failed to update task status";
      toast.error(msg);
    },
    onSettled: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["tasks", sprintId] });
    },
  });
}

export function useAssignTaskMutation(sprintId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, assigneeId }: { taskId: EntityId; assigneeId: EntityId }) =>
      tasksService.assign(taskId, assigneeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", sprintId] });
      toast.success("Task assigned successfully");
    },
    onError: () => {
      toast.error("Failed to assign task");
    },
  });
}

// ── Comments ──

export function useCreateCommentMutation(sprintId: EntityId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, content }: { taskId: EntityId; content: string }) =>
      commentsService.create(taskId, { content }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", sprintId] });
      toast.success("Comment added");
    },
    onError: () => {
      toast.error("Failed to add comment");
    },
  });
}

// ── Users ──

export function useUsersQuery(organizationId: EntityId | undefined) {
  return useQuery({
    queryKey: ["users", organizationId],
    queryFn: () => usersService.listByOrganization(organizationId!),
    enabled: Boolean(organizationId),
  });
}
