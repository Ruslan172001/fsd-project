import type z from "zod";

import type { ProjectSchema } from "../model/schema";
import type { Project } from "../model/types";

export function mapPrismaToDomain(project: z.infer<typeof ProjectSchema>): Project {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    color: project.color,
    status: project.status,
    progress: project.progress,
    membersCount: project.membersCount,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}
