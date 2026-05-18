import { useQuery } from "@tanstack/react-query";

import { getProjectAction } from "./actions";

export function useProjects() {
  return useQuery({
    queryKey: ["projects", "list"],
    queryFn: async () => {
      const result = await getProjectAction();
      if (!result.success) throw new Error(result.error);
      return result.data;
    },
    select: (data) =>
      data.map((project) => ({
        ...project,
        createdAt: new Date(project.createdAt),
        updatedAt: new Date(project.updatedAt),
      })),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
}
