import type { Quest } from "@/types";

export const quests: Quest[] = [
  {
    id: "amazon-mlss",
    title: "Amazon ML Summer School",
    organization: "Amazon · Remote",
    period: "July 2025 – September 2025",
    description:
      "Selected for Amazon's competitive nationwide ML Summer School—one of India's most sought-after applied ML programs for students.",
    rewards: [
      "Transformers",
      "LLMs",
      "RLHF",
      "Deep Learning",
      "CNNs",
      "Recommendation Systems",
      "Model Optimization",
      "Generative AI",
    ],
    status: "completed",
  },
  {
    id: "iiit-research",
    title: "Research Internship — AeroAgro",
    organization: "IIIT Nagpur",
    period: "Nov 2025 – April 2026",
    description:
      "Deep learning research for agricultural AI: benchmarking architectures for crop disease classification on real crop image datasets.",
    rewards: [
      "Crop Disease Detection",
      "PyTorch",
      "Model Evaluation",
      "CNN Benchmarking",
      "Precision / Recall / F1",
      "Confusion Matrix Analysis",
    ],
    status: "in-progress",
  },
];
