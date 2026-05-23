"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";

import { useCreateProjectStore } from "../model/store";
import { ProjectForm } from "./ProjectForm";

export function CreateProjectModal() {
  const { isOpen, close } = useCreateProjectStore();
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent className="sm:max-w-125">
        <DialogHeader>
          <DialogTitle>Новый проект</DialogTitle>
          <DialogDescription>
            Заполните форму, чтобы добавить проект в ваш рабочий процесс
          </DialogDescription>
        </DialogHeader>
        <ProjectForm onCancel={close} onSuccess={close} />
      </DialogContent>
    </Dialog>
  );
}
