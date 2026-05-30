"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { RegionHeader } from "./SkillFields";
import { ProjectLandmark } from "@/components/projects/ProjectLandmark";
import { ProjectPanel } from "@/components/projects/ProjectPanel";

export function ProjectForest() {
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const openProject = (p: Project) => {
    setActive(p);
    setOpen(true);
  };

  return (
    <section
      id="project-forest"
      className="relative scroll-mt-4 px-4 py-24 md:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-forest-gradient opacity-60" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <RegionHeader
          region="III"
          title="Project Forest"
          subtitle="Each landmark holds a system I built—click to step inside."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectLandmark
              key={project.id}
              project={project}
              index={i}
              onOpen={openProject}
            />
          ))}
        </div>
      </div>

      <ProjectPanel project={active} open={open} onOpenChange={setOpen} />
    </section>
  );
}
