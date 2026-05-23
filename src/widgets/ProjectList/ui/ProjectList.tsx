"use client";

import { ProjectCard } from "@/entities/project/ui/ProjectCard";
import { ProjectCardSkeleton } from "@/entities/project/ui/ProjectCardSkeleton";
import { useProjects } from "@/features/project/api/queries";

export function ProjectsList() {
  const { data, isLoading, error } = useProjects();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProjectCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-md bg-destructive/10 text-destructive">
        Ошибка: {error.message}
      </div>
    );
  }

  if (!data?.length) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Проектов пока нет. Создайте первый!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
