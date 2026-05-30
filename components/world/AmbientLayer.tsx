"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function AmbientLayer() {
  const { scrollYProgress } = useScroll();
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const cloudX1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const cloudX2 = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <motion.div style={{ y: skyY }} className="absolute inset-0 bg-sky-gradient" />

      <motion.div
        style={{ x: cloudX1 }}
        className="absolute left-[5%] top-[8%] h-16 w-32 rounded-full bg-white/70 blur-sm md:h-20 md:w-48"
      />
      <motion.div
        style={{ x: cloudX2 }}
        className="absolute right-[10%] top-[14%] h-12 w-28 rounded-full bg-white/60 blur-sm md:h-16 md:w-40"
      />
      <motion.div
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[40%] top-[6%] h-10 w-24 rounded-full bg-white/50 blur-sm"
      />

      <Bird flock={1} className="top-[12%] left-[15%]" delay={0} />
      <Bird flock={2} className="top-[18%] right-[20%]" delay={4} />
      <Bird flock={3} className="top-[10%] left-[55%]" delay={8} />

      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[30%] right-[12%] text-2xl opacity-70"
      >
        🦋
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[45%] left-[8%] text-xl opacity-60"
      >
        🦋
      </motion.div>
    </div>
  );
}

function Bird({
  className,
  delay,
  flock,
}: {
  className?: string;
  delay: number;
  flock: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 24 12"
      className={`absolute h-4 w-8 text-earth-700/50 md:h-5 md:w-10 ${className}`}
      animate={{ x: ["-10vw", "110vw"] }}
      transition={{
        duration: 35 + flock * 5,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    >
      <path
        d="M2 6 Q6 2 12 6 Q18 10 22 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </motion.svg>
  );
}

export function GrassSway({ className }: { className?: string }) {
  return (
    <div className={`grass-sway flex items-end gap-0.5 ${className}`} aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="inline-block w-1 origin-bottom rounded-t-full bg-moss-500/70"
          style={{
            height: `${10 + (i % 4) * 4}px`,
            animationDelay: `${i * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}
