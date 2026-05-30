"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RegionHeader } from "./SkillFields";
import { profile } from "@/data/profile";
import { Code2, Star, GitFork } from "lucide-react";

type GitHubData = {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  repos: Array<{
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
  }>;
};

export function OpenSourceLake() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section
      id="open-source-lake"
      className="relative scroll-mt-4 px-4 py-24 md:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-lake-gradient opacity-50" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <RegionHeader
          region="VI"
          title="Open Source Lake"
          subtitle="Floating islands of code—live from GitHub."
        />

        {loading && (
          <p className="mt-12 text-center text-earth-600">Loading GitHub islands…</p>
        )}

        {data && (
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border-3 border-sky-400/50 bg-cream-50/95 p-6 shadow-lg"
            >
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.avatar_url}
                  alt="GitHub avatar"
                  className="h-16 w-16 rounded-2xl border-2 border-earth-300"
                />
                <div>
                  <p className="font-display text-xl font-bold">@mrunmayee300</p>
                  <a
                    href={data.html_url}
                    className="text-sm text-moss-700 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View profile →
                  </a>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div className="rounded-xl bg-sky-100/80 p-3">
                  <dt className="text-xs text-earth-600">Repos</dt>
                  <dd className="font-display text-2xl font-bold text-earth-900">
                    {data.public_repos}
                  </dd>
                </div>
                <div className="rounded-xl bg-sky-100/80 p-3">
                  <dt className="text-xs text-earth-600">Followers</dt>
                  <dd className="font-display text-2xl font-bold text-earth-900">
                    {data.followers}
                  </dd>
                </div>
                <div className="rounded-xl bg-sky-100/80 p-3">
                  <dt className="text-xs text-earth-600">Following</dt>
                  <dd className="font-display text-2xl font-bold text-earth-900">
                    {data.following}
                  </dd>
                </div>
              </dl>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-moss-600 py-3 text-sm font-bold text-cream-50 hover:bg-moss-700"
              >
                <Code2 className="h-4 w-4" />
                Explore all repositories
              </a>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {data.repos.slice(0, 8).map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="block rounded-2xl border-2 border-sky-300/60 bg-cream-50/95 p-4 shadow-md transition hover:border-sky-500 hover:shadow-lg"
                >
                  <h4 className="font-display font-bold text-earth-900">{repo.name}</h4>
                  <p className="mt-1 line-clamp-2 text-xs text-earth-600">
                    {repo.description || "Open source project"}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-earth-500">
                    {repo.language && (
                      <span className="rounded bg-earth-200 px-2 py-0.5">{repo.language}</span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {!loading && !data && (
          <p className="mt-12 text-center text-earth-600">
            Could not load GitHub data. Visit{" "}
            <a href={profile.github} className="text-moss-700 underline">
              github.com/mrunmayee300
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
