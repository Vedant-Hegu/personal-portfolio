export interface CaseStudySection {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  decisions?: Array<{ title: string; detail: string }>;
}

export interface CaseStudyContent {
  title: string;
  category: string;
  summary: string;
  tags: string[];
  repositoryUrl: string;
  image: string;
  imageAlt: string;
  sections: CaseStudySection[];
  projectNumber?: string;
  discipline?: string;
  heroCaption?: [string, string];
  technicalSummary?: Array<{ label: string; value: string }>;
  overview?: {
    title: string;
    paragraphs: string[];
    facts: Array<{ label: string; value: string }>;
  };
  architecture?: {
    kind: "ppo" | "axi4-lite" | "fir";
    title: string;
    description: string;
  };
  registerMap?: Array<{
    address: string;
    register: string;
    access: string;
    reset: string;
    description: string;
    slot: string;
  }>;
  result?: { label: string; value: string; caption: string; note: string };
  technologies?: string[];
  technologyNote?: string;
  previousProject?: { title: string; href: string };
  nextProject?: { title: string; href: string };
}

export const bipedalWalkerCaseStudy: CaseStudyContent = {
  title: "Bipedal Walker RL",
  category: "Reinforcement learning · Continuous control",
  summary:
    "Training a 2D bipedal agent to walk in Gymnasium’s BipedalWalker-v3, then refining its reward signal to move from an energy-efficient shuffle toward upright, alternating steps.",
  tags: ["Reinforcement Learning", "PPO", "Gymnasium", "Stable-Baselines3", "Python"],
  repositoryUrl: "https://github.com/Vedant-Hegu/Bipedal_Walker_RL",
  image: "/projects/bipedal-walker.webp",
  imageAlt: "Bipedal Walker reinforcement learning project visual",
  sections: [
    {
      id: "overview",
      index: "01",
      eyebrow: "Problem framing",
      title: "Learning a gait through interaction.",
      paragraphs: [
        "BipedalWalker-v3 is a 2D physics environment in which a simulated two-legged walker must move forward across terrain while keeping its body balanced. The agent observes its state and controls the hip and knee joints through continuous actions.",
        "The challenge here was to learn a useful walking policy from reward feedback. The first policy could make progress with a low-effort shuffle, so the work shifted from simply maximizing forward movement to shaping rewards around posture and coordinated stepping.",
      ],
    },
    {
      id: "implementation",
      index: "02",
      eyebrow: "Implementation",
      title: "A training loop built around evidence.",
      paragraphs: [
        "The repository trains PPO with Stable-Baselines3 in Gymnasium’s BipedalWalker-v3. The project separates initial training, continued training, evaluation, video recording, and montage generation into Python entry points.",
        "EvalCallback tracks evaluation performance and saves the best policy checkpoint. Continued training can start from that best result and run another reward-shaping round, keeping model selection tied to evaluation rather than assuming the final training step is the strongest one.",
        "The README documents a local CPU run and estimates roughly one to two hours for training from scratch. It does not document a Google Colab-specific workflow, so this case study does not claim one.",
      ],
    },
    {
      id: "reward-design",
      index: "03",
      eyebrow: "Reward engineering",
      title: "More guidance changed the optimization landscape.",
      paragraphs: [
        "The first custom wrapper added bonuses for keeping the hull upright, alternating foot contact, and moving forward. This improved evaluation consistency and produced the project’s strongest reported evaluation round.",
        "A stricter wrapper then added a sustained swing-phase bonus: one leg must be lifted with a bent knee while the other stays planted. It also rewarded hip-angle separation as a stride signal. These terms were intended to discourage dragging and two-foot hopping.",
        "In practice, the stacked reward terms made PPO less stable. Training reward showed a sawtooth pattern: it could climb toward roughly 270, collapse, and relearn. The README describes this as policy collapse or catastrophic forgetting, and reports mixed, unstable results for the stricter phase.",
      ],
      decisions: [
        {
          title: "Upright posture",
          detail: "Rewarded hull angles closer to upright; the stricter wrapper used a squared tilt penalty.",
        },
        {
          title: "Alternating foot contact",
          detail: "The posture wrapper added a bonus when one foot contacted the ground and the other did not.",
        },
        {
          title: "Leg lift with a bent knee",
          detail: "The stricter wrapper required a lifted, bent leg to persist through a swing phase while the opposite foot stayed planted.",
        },
        {
          title: "Hip-angle separation",
          detail: "A stride bonus applied when the two hip angles were separated beyond the configured threshold.",
        },
      ],
    },
  ],
};
