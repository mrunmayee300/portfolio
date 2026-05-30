"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { RegionHeader } from "./SkillFields";
import { Button } from "@/components/ui/button";
import { Code2, Link2, Mail, FileDown } from "lucide-react";

const links = [
  { href: profile.github, label: "GitHub", icon: Code2 },
  { href: profile.linkedin, label: "LinkedIn", icon: Link2 },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
];

export function ContactCampfire() {
  return (
    <section
      id="contact-campfire"
      className="relative min-h-[70vh] scroll-mt-4 px-4 pb-32 pt-24 md:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <RegionHeader
          region="VII"
          title="Contact Campfire"
          subtitle="Rest a moment—the journey ends here, but the conversation begins."
        />

        <div className="relative mx-auto mt-16">
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mx-auto text-6xl"
            aria-hidden
          >
            🔥
          </motion.div>
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-4xl"
            aria-hidden
          >
            🧑‍💻
          </motion.span>
        </div>

        <p className="mt-12 font-display text-2xl font-bold text-earth-900">
          Thanks for visiting my world.
        </p>
        <p className="mt-2 text-earth-600">
          Let&apos;s build something meaningful together.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map(({ href, label, icon: Icon }) => (
            <Button key={label} asChild variant="outline">
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon className="h-4 w-4" />
                {label}
              </a>
            </Button>
          ))}
          <Button asChild variant="accent">
            <a href="/docs/resumes/AI.pdf" download>
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>

        <p className="mt-10 text-sm text-earth-500">
          {profile.email} · {profile.phone}
        </p>
      </div>
    </section>
  );
}
