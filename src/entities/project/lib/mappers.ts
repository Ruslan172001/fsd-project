import type z from "zod";

import type { ProjectSchema } from "../model/schema";
import type { Project } from "../model/types";

export function mapPrismaToDomain(project: z.infer<typeof ProjectSchema>): Project {
  return {
    id: project.id,
    name: project.name,
    description: project.description,
    color: project.color,
    progress: project.progress,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}
