"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { achievements } from "@/data/achievements";
import { RegionHeader } from "./SkillFields";

export function AchievementMountains() {
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());

  const unlock = (id: string) => {
    setUnlocked((prev) => new Set(prev).add(id));
    if (typeof window !== "undefined" && "AudioContext" in window) {
      try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 520 + Math.random() * 120;
        gain.gain.value = 0.05;
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } catch {
        /* optional sound */
      }
    }
  };

  return (
    <section
      id="achievement-mountains"
      className="relative scroll-mt-4 overflow-hidden px-4 py-24 md:px-8"
    >
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-mountain-gradient" aria-hidden />

      <div className="relative mx-auto max-w-5xl">
        <RegionHeader
          region="V"
          title="Achievement Mountains"
          subtitle="Badges earned along the climb—tap to unlock."
        />

        <div className="relative mt-16 flex flex-col gap-6">
          <div className="mx-auto h-2 w-full max-w-md rounded-full bg-earth-300/50" />
          {achievements.map((a, i) => (
            <motion.button
              key={a.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => unlock(a.id)}
              className={`mx-auto flex w-full max-w-md items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                unlocked.has(a.id)
                  ? "border-sun-500 bg-sun-100/90 shadow-lg"
                  : "border-earth-300 bg-cream-100/90 hover:border-moss-400"
              }`}
              style={{ marginLeft: `${(i % 3) * 8 + 4}%`, marginRight: "auto" }}
            >
              <motion.span
                animate={
                  unlocked.has(a.id)
                    ? { scale: [1, 1.3, 1], rotate: [0, 10, 0] }
                    : {}
                }
                className="text-3xl"
              >
                {a.emoji}
              </motion.span>
              <div>
                <h3 className="font-display font-bold text-earth-900">{a.title}</h3>
                <p className="text-sm text-earth-600">{a.description}</p>
                {a.year && (
                  <p className="mt-1 text-xs font-semibold text-moss-700">{a.year}</p>
                )}
              </div>
              {unlocked.has(a.id) && (
                <span className="ml-auto text-xs font-bold text-sun-700">Unlocked!</span>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
