"use server";

import { z } from "zod";

import prisma from "@/shared/lib/prisma";

import { mapPrismaToDomain } from "../lib/mappers";
import { ProjectSchema } from "../model/schema";
export async function getProjectAction() {
  try {
    const rawProject = await prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        description: true,
        color: true,
        status: true,
        progress: true,
        membersCount: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    const validateProjects = z.array(ProjectSchema).parse(rawProject);
    const projects = validateProjects.map(mapPrismaToDomain);
    return { success: true, data: projects } as const;
  } catch (error) {
    console.error("[getProjectAction], Failed to fetch projects", error);
    return { success: false, error: "Не удалось получить проекты" } as const;
  }
}
