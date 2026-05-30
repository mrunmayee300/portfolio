"use client";

import { motion } from "framer-motion";

type RegionMarkerProps = {
  id: string;
  label: string;
  icon: string;
};

export function RegionMarker({ id, label, icon }: RegionMarkerProps) {
  return (
    <a
      href={`#${id}`}
      className="group flex flex-col items-center gap-1 rounded-xl px-2 py-1 transition hover:bg-cream-200/60"
    >
      <motion.span
        whileHover={{ scale: 1.15, rotate: [-3, 3, 0] }}
        className="text-lg md:text-xl"
      >
        {icon}
      </motion.span>
      <span className="max-w-[4.5rem] text-center text-[10px] font-semibold leading-tight text-earth-700 group-hover:text-moss-700 md:text-xs">
        {label}
      </span>
    </a>
  );
}
