export type Skill = {
  id: string;
  name: string;
  emoji: string;
  years: string;
  projects: string[];
  description: string;
  category: "ai" | "backend" | "data" | "infra" | "languages";
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  landmark: string;
  landmarkEmoji: string;
  problem: string;
  architecture: string[];
  techStack: string[];
  impact: string[];
  github?: string;
  demo?: string;
  highlights: string[];
  region: "ai" | "sde" | "data" | "research";
};

export type Quest = {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  rewards: string[];
  status: "completed" | "in-progress";
};

export type Achievement = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  year?: string;
};

export type Profile = {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  leetcode: string;
  codechef: string;
  x: string;
  education: string;
  school: string;
  intro: string;
  tags: string[];
};
