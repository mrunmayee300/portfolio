"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types";

type ProjectLandmarkProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

const landmarkStyles: Record<string, string> = {
  "wizard tower": "from-violet-200 to-violet-100 border-violet-400",
  "traveler's camp": "from-amber-100 to-orange-50 border-amber-400",
  "ancient library": "from-stone-200 to-amber-50 border-stone-400",
  "magic paint workshop": "from-pink-100 to-rose-50 border-pink-400",
  "windmill district": "from-sky-100 to-slate-100 border-sky-500",
  "research shrine": "from-indigo-100 to-purple-50 border-indigo-400",
  "harvest market": "from-lime-100 to-green-50 border-lime-500",
  "crossroads signpost": "from-yellow-100 to-amber-50 border-yellow-500",
  "golden scales": "from-yellow-200 to-amber-100 border-amber-500",
};

export function ProjectLandmark({ project, index, onOpen }: ProjectLandmarkProps) {
  const styleKey = project.landmark.toLowerCase();
  const gradient = landmarkStyles[styleKey] ?? "from-moss-100 to-cream-100 border-moss-400";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ scale: 1.04, y: -6 }}
      onClick={() => onOpen(project)}
      className={`group relative flex min-h-[200px] w-full flex-col items-center justify-end rounded-3xl border-3 bg-gradient-to-b p-5 text-left shadow-md transition hover:shadow-xl ${gradient}`}
    >
      <motion.span
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3 + index * 0.2, repeat: Infinity }}
        className="text-5xl md:text-6xl"
      >
        {project.landmarkEmoji}
      </motion.span>
      <h3 className="mt-3 font-display text-lg font-bold text-earth-900 group-hover:text-moss-800">
        {project.name}
      </h3>
      <p className="mt-1 text-center text-xs text-earth-600">{project.landmark}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-1">
        {project.highlights.slice(0, 3).map((h) => (
          <span
            key={h}
            className="rounded-md bg-cream-100/80 px-2 py-0.5 text-[10px] font-medium text-earth-700"
          >
            {h}
          </span>
        ))}
      </div>
      <span className="mt-3 text-xs font-semibold text-moss-700 opacity-0 transition group-hover:opacity-100">
        Click to explore →
      </span>
    </motion.button>
  );
}
