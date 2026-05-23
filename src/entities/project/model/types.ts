export type ProjectId = string;

export interface Project {
  id: ProjectId;
  name: string;
  description: string | null;
  color: string;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}
