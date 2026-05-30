"use client";

import { motion } from "framer-motion";
import { quests } from "@/data/quests";
import { RegionHeader } from "./SkillFields";
import { Scroll } from "lucide-react";

export function QuestBoard() {
  return (
    <section
      id="quest-board"
      className="relative scroll-mt-4 px-4 py-24 md:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <RegionHeader
          region="IV"
          title="Quest Board"
          subtitle="Experience isn't a timeline—it's quests completed along the journey."
        />

        <div className="relative mt-12 rounded-3xl border-4 border-earth-600 bg-gradient-to-b from-earth-700 to-earth-800 p-8 shadow-2xl md:p-12">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-earth-900 px-6 py-2 shadow-lg">
            <Scroll className="mx-auto h-6 w-6 text-sun-300" />
          </div>

          <div className="space-y-8">
            {quests.map((quest, i) => (
              <motion.article
                key={quest.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border-2 border-sun-400/40 bg-cream-100/95 p-6 text-earth-900 shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-moss-700">
                      Quest {i + 1}
                      {quest.status === "in-progress" && " · In Progress"}
                    </p>
                    <h3 className="font-display text-xl font-bold">{quest.title}</h3>
                    <p className="text-sm text-earth-600">
                      {quest.organization} · {quest.period}
                    </p>
                  </div>
                  <span className="rounded-lg bg-sun-300 px-3 py-1 text-xs font-bold text-earth-900">
                    {quest.status === "completed" ? "✓ Complete" : "⚔ Active"}
                  </span>
                </div>
                <p className="mt-3 text-sm text-earth-700">{quest.description}</p>
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase text-earth-800">Quest Rewards</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quest.rewards.map((r) => (
                      <span
                        key={r}
                        className="rounded-full border border-moss-400 bg-moss-100 px-2.5 py-1 text-xs font-semibold text-moss-900"
                      >
                        ⚔ {r}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
