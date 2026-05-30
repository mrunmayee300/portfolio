"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/data/skills";
import type { Skill } from "@/types";
import { SkillCrop } from "@/components/skills/SkillCrop";

export function SkillFields() {
  const [selected, setSelected] = useState<Skill | null>(skills[0]);

  return (
    <section
      id="skill-fields"
      className="relative scroll-mt-4 px-4 py-24 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <RegionHeader
          region="II"
          title="Skill Fields"
          subtitle="Every crop is a craft I've grown through projects and research."
        />

        <div className="relative mt-12 rounded-3xl border-4 border-moss-400/50 bg-gradient-to-b from-moss-200/40 to-moss-100/30 p-6 md:p-10">
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[repeating-linear-gradient(90deg,transparent,transparent_48px,rgba(74,124,89,0.06)_48px,rgba(74,124,89,0.06)_49px)]" />

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {skills.map((skill, i) => (
              <SkillCrop
                key={skill.id}
                skill={skill}
                index={i}
                selected={selected?.id === skill.id}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-8 rounded-2xl border-2 border-earth-300 bg-cream-50 p-6 shadow-inner"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-earth-900">
                    {selected.emoji} {selected.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-moss-700">
                    Experience · {selected.years}
                  </p>
                </div>
                <span className="rounded-full bg-earth-200 px-3 py-1 text-xs font-bold uppercase text-earth-700">
                  {selected.category}
                </span>
              </div>
              <p className="mt-4 text-earth-700">{selected.description}</p>
              <p className="mt-3 text-sm text-earth-600">
                <span className="font-semibold text-earth-800">Harvested in: </span>
                {selected.projects.join(" · ")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function RegionHeader({
  region,
  title,
  subtitle,
}: {
  region: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-moss-700">
        Region {region}
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold text-earth-900 md:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-earth-600">{subtitle}</p>
    </div>
  );
}

export { RegionHeader };
