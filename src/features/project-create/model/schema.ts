import { z } from "zod";

export const ProjectCreateFormSchema = z.object({
  name: z
    .string()
    .min(3, "Название должно содержать минимум 3 символа")
    .max(50, "Название слишком длинное")
    .trim(),

  description: z.string().max(200, "Описание слишком длинное").optional(),

  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Неверный формат цвета"),
});
export type CreateProjectInput = z.infer<typeof ProjectCreateFormSchema>;
