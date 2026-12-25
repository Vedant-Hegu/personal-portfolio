import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site-metadata";
import CaseStudyPage from "@/components/projects/case-study/case-study-page";
import { bipedalWalkerCaseStudy } from "@/components/projects/case-study/case-study-content";

export const metadata: Metadata = {
  title: "Bipedal Walker RL | Project Case Study",
  description:
    "An engineering case study of PPO training and reward design for Gymnasium’s BipedalWalker-v3 environment.",
  alternates: { canonical: canonicalUrl("/projects/bipedal-walker-rl") },
  openGraph: {
    title: "Bipedal Walker RL | Project Case Study",
    description:
      "PPO, reward shaping, evaluation, and checkpoint selection for a simulated bipedal walker.",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Bipedal Walker RL | Project Case Study",
    description:
      "PPO training, reward shaping, evaluation, and checkpoint selection for a simulated bipedal walker.",
  },
};

export default function BipedalWalkerCaseStudyRoute() {
  return <CaseStudyPage study={bipedalWalkerCaseStudy} />;
}
