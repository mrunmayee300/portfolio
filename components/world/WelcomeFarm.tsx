"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { GrassSway } from "./AmbientLayer";

export function WelcomeFarm() {
  return (
    <section
      id="welcome-farm"
      className="relative min-h-[100svh] scroll-mt-4 px-4 pb-24 pt-16 md:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-2 text-center font-display text-sm font-semibold uppercase tracking-widest text-moss-700"
        >
          Region I · Welcome Farm
        </motion.p>

        <div className="relative mx-auto mt-8 max-w-3xl">
          {/* Farmhouse */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto w-fit"
          >
            <svg
              viewBox="0 0 200 160"
              className="h-40 w-52 md:h-52 md:w-64"
              aria-hidden
            >
              <rect x="50" y="70" width="100" height="70" fill="#8B6914" rx="4" />
              <polygon points="100,25 30,75 170,75" fill="#A0522D" />
              <rect x="85" y="100" width="30" height="40" fill="#5D4037" rx="2" />
              <rect x="60" y="90" width="22" height="22" fill="#87CEEB" opacity="0.8" />
              <rect x="118" y="90" width="22" height="22" fill="#87CEEB" opacity="0.8" />
              <rect x="95" y="55" width="10" height="25" fill="#6D4C41" />
            </svg>
          </motion.div>

          {/* Player character */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 left-1/2 -translate-x-16 md:-translate-x-20"
            aria-hidden
          >
            <span className="text-4xl md:text-5xl">🧑‍🌾</span>
          </motion.div>

          {/* Speech bubble */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative mx-auto mt-4 max-w-lg rounded-3xl border-3 border-earth-400 bg-cream-50 px-6 py-5 shadow-lg"
          >
            <div className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 border-l-3 border-t-3 border-earth-400 bg-cream-50" />
            <p className="text-center font-display text-lg font-bold text-earth-900 md:text-xl">
              {profile.intro}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {profile.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-moss-300 bg-moss-100/80 px-3 py-1 text-xs font-semibold text-moss-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="mt-8 flex justify-center">
            <GrassSway />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 text-center"
          >
            <h1 className="font-display text-3xl font-bold text-earth-900 md:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-earth-600">{profile.title}</p>
            <p className="mt-1 text-sm text-earth-500">{profile.school}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
