import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { Project } from "@/entities/project/model/types";

import type { CreateProjectInput } from "./../model/schema";
import { CreateProjectAction } from "./actions";

const PROJECTS_QUERY_KEY = ["projects", "list"];

interface CreateProjectContext {
  previousProjects?: Project[] | undefined;
}
export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateProjectInput) => {
      const result = await CreateProjectAction(input);

      if (!result.success) throw new Error(result.error || "Ошибка сервера");

      return result.data;
    },
    onMutate: async (newProjectInput): Promise<CreateProjectContext> => {
      await queryClient.cancelQueries({ queryKey: PROJECTS_QUERY_KEY });
      const previousProjects = queryClient.getQueryData<Project[]>(PROJECTS_QUERY_KEY);

      const optimisticProjects: Project = {
        ...newProjectInput,
        id: `temp-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
        progress: 0,
        description: newProjectInput.description || null,
        name: "",
      };
      queryClient.setQueryData<Project[]>(PROJECTS_QUERY_KEY, (old = []) => [
        optimisticProjects,
        ...old,
      ]);
      return { previousProjects };
    },
    onError: (err, _newProject, context) => {
      console.error("Ошибка создания:", err);
      if (context?.previousProjects) {
        queryClient.setQueryData(PROJECTS_QUERY_KEY, context.previousProjects);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_QUERY_KEY });
    },
  });
}
