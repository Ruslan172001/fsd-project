"use client";
import { Button } from "@/shared/ui/button";
import { CreateProjectModal, useCreateProjectStore } from "@/features/project-create";
import { ProjectsList } from "@/widgets/ProjectList/ui/ProjectList";

export default function Home() {
  const openCreateModal = useCreateProjectStore((state) => state.open);
  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Проекты</h1>
        <Button onClick={openCreateModal}>+ Новый проект</Button>
      </div>

      <ProjectsList />
      <CreateProjectModal />
    </div>
  );
}
