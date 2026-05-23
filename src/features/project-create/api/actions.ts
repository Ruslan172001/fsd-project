"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/shared/lib/prisma";

import { ProjectCreateFormSchema } from "../model/schema";

import { Prisma } from "@/generated/prisma/client";

export async function CreateProjectAction(rawData: unknown) {
  const parsed = ProjectCreateFormSchema.safeParse(rawData);

  if (!parsed.success) {
    console.error("[CreateProjectAction] Validation failed:", parsed.error.flatten().fieldErrors);
    return {
      success: false as const,
      error: "Validation Failed",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const project = await prisma.project.create({
      data: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        color: parsed.data.color,
      },
    });

    revalidatePath("/projects");

    return { success: true as const, data: project };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      console.error("[CreateProjectAction] Prisma error:", {
        code: error.code,
        message: error.message,
        meta: error.meta,
      });

      if (error.code === "P2002") {
        return {
          success: false as const,
          error: "Проект с таким названием уже существует",
          field: "name",
        };
      }
    }

    console.error("[CreateProjectAction] Unknown error:", error);
    return {
      success: false as const,
      error: "Не удалось создать проект в базе данных",
    };
  }
}
