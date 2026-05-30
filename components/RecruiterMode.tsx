"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Briefcase } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { quests } from "@/data/quests";
import { skills } from "@/data/skills";

export function RecruiterMode() {
  const [open, setOpen] = useState(false);

  const topSkills = skills
    .filter((s) => ["ai", "backend", "languages"].includes(s.category))
    .slice(0, 12)
    .map((s) => s.name);

  const topProjects = projects.slice(0, 5);

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        variant="accent"
        size="lg"
        className="fixed right-4 top-4 z-50 shadow-lg md:right-6 md:top-6"
        aria-label="Open recruiter mode"
      >
        <Briefcase className="h-4 w-4" />
        <span className="hidden sm:inline">Recruiter Mode</span>
        <span className="sm:hidden">30s Brief</span>
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="max-w-lg bg-cream-50">
          <SheetHeader>
            <SheetTitle>Recruiter Mode · 30 Second Brief</SheetTitle>
            <SheetDescription>
              {profile.name} — AI Engineer & Software Engineer
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="flex-1 px-6 pb-8">
            <div className="space-y-6 pr-4">
              <section>
                <h3 className="font-display font-bold text-earth-900">Summary</h3>
                <p className="mt-2 text-sm text-earth-700">
                  3rd-year ECE at IIIT Nagpur (2027). Amazon ML Summer School &apos;25.
                  Builds production AI systems (RAG, agents, GenAI) and distributed backends
                  (Kafka, Go, observability). 300+ DSA problems · LeetCode Knight.
                </p>
              </section>

              <section>
                <h3 className="font-display font-bold text-earth-900">Core Skills</h3>
                <p className="mt-2 text-sm text-earth-700">{topSkills.join(" · ")}</p>
              </section>

              <section>
                <h3 className="font-display font-bold text-earth-900">Experience</h3>
                <ul className="mt-2 space-y-3">
                  {quests.map((q) => (
                    <li key={q.id} className="text-sm text-earth-700">
                      <strong>{q.title}</strong> — {q.organization} ({q.period})
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-display font-bold text-earth-900">Top Projects</h3>
                <ul className="mt-2 space-y-3">
                  {topProjects.map((p) => (
                    <li key={p.id} className="text-sm text-earth-700">
                      <strong>{p.name}</strong> — {p.tagline}
                      {p.github && (
                        <>
                          {" "}
                          <a
                            href={p.github}
                            className="text-moss-700 underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            GitHub
                          </a>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="flex flex-col gap-2 pt-2">
                <Button asChild>
                  <a href="/docs/resumes/AI.pdf" download>
                    Download AI Resume (PDF)
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="/docs/resumes/SDE.pdf" download>
                    Download SDE Resume (PDF)
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <a href={`mailto:${profile.email}`}>Email {profile.email}</a>
                </Button>
              </div>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </>
  );
}
