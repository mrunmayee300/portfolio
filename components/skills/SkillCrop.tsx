"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/types";

type SkillCropProps = {
  skill: Skill;
  index: number;
  onSelect: (skill: Skill) => void;
  selected: boolean;
};

export function SkillCrop({ skill, index, onSelect, selected }: SkillCropProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 8) * 0.03 }}
      whileHover={{ scale: 1.06, y: -4 }}
      onClick={() => onSelect(skill)}
      className={`group relative flex flex-col items-center rounded-2xl border-2 p-3 transition ${
        selected
          ? "border-sun-500 bg-sun-100/90 shadow-md"
          : "border-moss-300/60 bg-cream-100/80 hover:border-moss-500 hover:bg-moss-50/80"
      }`}
    >
      <span className="text-2xl md:text-3xl">{skill.emoji}</span>
      <span className="mt-1 text-center text-xs font-bold text-earth-800 md:text-sm">
        {skill.name}
      </span>
      <span
        className={`mt-1 h-8 w-1 rounded-full bg-moss-500 transition group-hover:h-10 ${
          selected ? "h-10 bg-sun-600" : ""
        }`}
      />
    </motion.button>
  );
}
