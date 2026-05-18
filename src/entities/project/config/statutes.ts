import type { ProjectStatus } from "@/entities/project/model/types";
export const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  TODO: { label: "TODO", variant: "secondary" },
  IN_PROGRESS: { label: "IN PROGRESS", variant: "default" },
  IN_REVIEW: { label: "IN REVIEW", variant: "outline" },
  DONE: { label: "DONE", variant: "destructive" },
};
