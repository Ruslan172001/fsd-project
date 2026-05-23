import { useQuery } from "@tanstack/react-query";

import { getProjectsAction } from "./actions";

export const PROJECTS_QUERY_KEY = ["projects", "list"] as const;

export function useProjects() {
  return useQuery({
    queryKey: PROJECTS_QUERY_KEY,
    queryFn: async () => {
      const result = await getProjectsAction();
      if (!result.success) throw new Error(result.error);
      return result.data;
    },
    select: (data) =>
      data.map((p) => ({
        ...p,
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
      })),
    staleTime: 1000 * 60 * 5,
  });
}
