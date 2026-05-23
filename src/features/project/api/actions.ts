"use server";

import prisma from "@/shared/lib/prisma";
import { mapPrismaToDomain } from "@/entities/project/lib/mappers";
import { ProjectSchema } from "@/entities/project/model/schema";

export async function getProjectsAction() {
  try {
    const rawProjects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });

    const validated = ProjectSchema.array().parse(rawProjects);
    const projects = validated.map(mapPrismaToDomain);

    return { success: true as const, data: projects };
  } catch (error) {
    console.error("[getProjectsAction]", error);
    return { success: false as const, error: "Не удалось загрузить проекты" };
  }
}
