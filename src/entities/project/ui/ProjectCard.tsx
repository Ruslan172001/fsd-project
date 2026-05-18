import { Calendar, MoreVertical, User } from "lucide-react";
import { useMemo } from "react";

import { formatDate } from "@/shared/lib/date";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Progress } from "@/shared/ui/progress";

import { STATUS_CONFIG } from "../config/statutes";
import type { Project } from "../model/types";

interface ProjectCardProps {
  project: Project;
  onClick?: (id: string) => void;
  onAction?: (action: "edit" | "delete" | "archive", id: string) => void;
}
export function ProjectCard({ project, onClick, onAction }: ProjectCardProps) {
  const status = STATUS_CONFIG[project.status];
  const formattedDate = useMemo(() => formatDate(project.updatedAt), [project.updatedAt]);

  return (
    <Card
      className="group cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
      onClick={() => onClick?.(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.(project.id)}
      aria-label={`Проект: ${project.title}`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-3 w-3 shrink-0 ronded-full ring-2 ring-background"
              style={{ backgroundColor: project.color }}
              aria-hidden="true"
            />
            <CardTitle className="truncate text-base font-semibold">{project.title}</CardTitle>
          </div>
          <Badge variant={status.variant} className="shrink-0">
            {status.label}
          </Badge>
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
            aria-label={`Прогресс ${project.progress}%`}
          />
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <User className="h-3.5 w-3.5" />
          <span>{project.membersCount}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger onClick={(e) => e.stopPropagation()}>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Открыть меню</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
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
