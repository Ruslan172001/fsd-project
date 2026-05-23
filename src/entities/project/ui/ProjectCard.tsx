"use client";
import { Calendar, MoreVertical } from "lucide-react";
import { useMemo } from "react";

import { formatDate } from "@/shared/lib/date";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Progress } from "@/shared/ui/progress";

import type { Project } from "../model/types";

interface ProjectCardProps {
  project: Project;
  onClick?: (id: string) => void;
  onAction?: (action: "edit" | "delete" | "archive", id: string) => void;
}
export function ProjectCard({ project, onClick, onAction }: ProjectCardProps) {
  const formattedDate = useMemo(() => formatDate(project.updatedAt), [project.updatedAt]);
  const handleTitleClick = () => onClick?.(project.id);
  return (
    <Card className="transition-all hover:shadow-md hover:border-primary/50">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span
              className="h-3 w-3 shrink-0 rounded-full ring-2 ring-background"
              style={{ backgroundColor: project.color }}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={handleTitleClick}
              className="truncate text-base font-semibold text-left hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm transition-colors"
              aria-label={`Открыть проект: ${project.name}`}
            >
              {project.name}
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-2">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {project.description || "Без описания"}
        </p>

        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Прогресс</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <Progress
            value={project.progress}
            className="h-1.5"
            aria-label={`Прогресс: ${project.progress}%`}
          />
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formattedDate}</span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  aria-label="Действия с проектом"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              }
            ></DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onAction?.("edit", project.id)}>
                Редактировать
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAction?.("archive", project.id)}>
                Архивировать
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => onAction?.("delete", project.id)}
              >
                Удалить
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardFooter>
    </Card>
  );
}
