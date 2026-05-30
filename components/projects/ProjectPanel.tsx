"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types";
import { ExternalLink, Code2 } from "lucide-react";

type ProjectPanelProps = {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProjectPanel({ project, open, onOpenChange }: ProjectPanelProps) {
  if (!project) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-cream-50">
        <SheetHeader>
          <p className="text-sm font-semibold text-moss-700">
            {project.landmarkEmoji} {project.landmark}
          </p>
          <SheetTitle>{project.name}</SheetTitle>
          <SheetDescription>{project.tagline}</SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 pb-8">
          <div className="space-y-6 pr-4">
            <section>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-earth-800">
                The Problem
              </h4>
              <p className="mt-2 text-earth-700">{project.problem}</p>
            </section>

            <section>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-earth-800">
                Architecture
              </h4>
              <ul className="mt-2 space-y-2">
                {project.architecture.map((line) => (
                  <li
                    key={line}
                    className="flex gap-2 text-sm text-earth-700 before:content-['▸'] before:text-moss-600"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-earth-800">
                Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-moss-300 bg-moss-50 px-2 py-1 text-xs font-semibold text-moss-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-earth-800">
                Impact
              </h4>
              <ul className="mt-2 space-y-2">
                {project.impact.map((line) => (
                  <li key={line} className="text-sm text-earth-700">
                    ✦ {line}
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.github && (
                <Button asChild variant="default">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Code2 className="h-4 w-4" />
                    View on GitHub
                  </a>
                </Button>
              )}
              {project.demo && (
                <Button asChild variant="outline">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
