"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function EasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [treasureOpen, setTreasureOpen] = useState(false);
  const [catFound, setCatFound] = useState(false);
  const [secretMsg, setSecretMsg] = useState<string | null>(null);

  const showSecret = useCallback((msg: string) => {
    setSecretMsg(msg);
    setTimeout(() => setSecretMsg(null), 4000);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = KONAMI[konamiIndex];
      const normalized =
        expected === "b" || expected === "a" ? key : e.key;

      if (normalized === expected || key === expected) {
        const next = konamiIndex + 1;
        if (next === KONAMI.length) {
          showSecret("🎮 Secret unlocked: Master Explorer badge earned!");
          setKonamiIndex(0);
        } else {
          setKonamiIndex(next);
        }
      } else {
        setKonamiIndex(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [konamiIndex, showSecret]);

  return (
    <>
      {/* Hidden cat */}
      <button
        type="button"
        onClick={() => {
          setCatFound(true);
          showSecret("🐱 You found the farm cat! Curiosity unlocked.");
        }}
        className="fixed bottom-28 left-4 z-30 text-2xl opacity-30 transition hover:opacity-100 md:bottom-32"
        aria-label="Hidden cat"
      >
        {catFound ? "😺" : "🐈"}
      </button>

      {/* Treasure chest */}
      <button
        type="button"
        onClick={() => {
          setTreasureOpen(!treasureOpen);
          if (!treasureOpen) {
            showSecret("💎 Treasure: mrunmayeesangode@gmail.com — say hi!");
          }
        }}
        className="fixed bottom-36 right-4 z-30 text-2xl opacity-40 transition hover:opacity-100 md:bottom-40 md:right-8"
        aria-label="Hidden treasure chest"
      >
        {treasureOpen ? "📭" : "🧳"}
      </button>

      <AnimatePresence>
        {secretMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed left-1/2 top-20 z-[60] -translate-x-1/2 rounded-2xl border-2 border-sun-500 bg-sun-100 px-6 py-3 text-center font-display text-sm font-bold text-earth-900 shadow-xl"
          >
            {secretMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
