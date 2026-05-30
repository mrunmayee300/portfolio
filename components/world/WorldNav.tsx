"use client";

import { RegionMarker } from "./RegionMarker";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Map } from "lucide-react";

const regions = [
  { id: "welcome-farm", label: "Farm", icon: "🏡" },
  { id: "skill-fields", label: "Fields", icon: "🌾" },
  { id: "project-forest", label: "Forest", icon: "🌲" },
  { id: "quest-board", label: "Quests", icon: "📜" },
  { id: "achievement-mountains", label: "Peaks", icon: "⛰️" },
  { id: "open-source-lake", label: "Lake", icon: "💧" },
  { id: "contact-campfire", label: "Camp", icon: "🔥" },
];

export function WorldNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border-2 border-earth-300/80 bg-cream-100/90 px-2 py-2 shadow-lg backdrop-blur-md md:bottom-6">
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-none md:gap-1">
          <Map className="ml-1 hidden h-4 w-4 shrink-0 text-moss-600 sm:block" />
          {regions.map((r) => (
            <RegionMarker key={r.id} {...r} />
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
