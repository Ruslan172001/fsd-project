"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";

import { useCreateProject } from "../api/mutations";
import type { CreateProjectInput } from "../model/schema";
import { ProjectCreateFormSchema } from "../model/schema";

interface ProjectFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}
export function ProjectForm({ onSuccess, onCancel }: ProjectFormProps) {
  const { mutate: createProject, isPending } = useCreateProject();
  const form = useForm<CreateProjectInput>({
    resolver: zodResolver(ProjectCreateFormSchema),
    defaultValues: {
      name: "",
      description: "",
      color: "#8b5cf6",
    },
  });
  const { register, handleSubmit, setError, formState } = form;
  const { errors, isDirty } = formState;

  const onSubmit = handleSubmit((data) => {
    createProject(data, {
      onSuccess: () => {
        form.reset();
        onSuccess();
      },
      onError: (error) => {
        console.error("Form submission error:", error);
      },
    });
  });
  useEffect(() => {
    const handleBeforeReload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handleBeforeReload);
    return () => window.removeEventListener("beforeunload", handleBeforeReload);
  }, [isDirty]);

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">
          Название проекта <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          placeholder="FlowTask"
          {...register("name")}
          disabled={isPending}
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Описание</Label>
        <Textarea
          id="description"
          placeholder="Описание проекта"
          {...register("description")}
          disabled={isPending}
          className=" min-h-20 resize-none"
        />
        {errors.description && (
          <p className="text-xs text-destructive">{errors.description.message}</p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="color">Цвет</Label>
          <div className="flex gap-2 items-center">
            <Input
              type="color"
              id="color"
              {...register("color")}
              disabled={isPending}
              className="h-10 w-14 p-1 cursor-pointer"
            />
            <Input
              {...register("color")}
              disabled={isPending}
              className="flex-1 font-mono text-sm"
            />
          </div>
          {errors.color && <p className="text-xs text-destructive">{errors.color.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
          Отмена
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Создание..." : "Создать проект"}
        </Button>
      </div>
    </form>
  );
}
