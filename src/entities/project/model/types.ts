export type ProjectId = string;

export type ProjectStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
export interface Project {
  id: ProjectId;
  title: string;
  description: string | null;
  color: string;
  status: ProjectStatus;
  progress: number;
  membersCount: number;
  createdAt: Date;
  updatedAt: Date;
}
