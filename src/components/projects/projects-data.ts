export type ShowcaseProject = {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  href?: string;
  tags: string[];
  image: string;
  assetAvailable: boolean;
  previewKind: "walker" | "axi" | "fir";
  accent: "lilac" | "plum" | "rose";
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "bipedal-walker",
    number: "01",
    category: "Reinforcement Learning",
    title: "Bipedal Walker RL",
    description:
      "Training a simulated two-legged agent to learn stable walking behaviour using Proximal Policy Optimization.",
    href: "/projects/bipedal-walker-rl",
    tags: ["Python", "PPO", "Gymnasium", "Stable-Baselines3"],
    image: "/projects/bipedal-walker.webp",
    assetAvailable: true,
    previewKind: "walker",
    accent: "lilac",
  },
  {
    id: "axi4-soc-explorer",
    number: "02",
    category: "Digital Systems",
    title: "AXI4-Lite SoC Explorer",
    description:
      "A 32-bit Verilog AXI4-Lite subsystem with mapped registers, counter and interrupt logic, GPIO, and a simulation explorer.",
    href: "/projects/axi4-lite-soc-explorer",
    tags: ["Verilog HDL", "AXI4-Lite", "Icarus Verilog", "RTL Design"],
    image: "/projects/axi4-soc-explorer.webp",
    assetAvailable: true,
    previewKind: "axi",
    accent: "plum",
  },
  {
    id: "fir-filter",
    number: "03",
    category: "Digital Design / RTL",
    title: "8-Tap FIR Filter",
    description:
      "An RTL implementation of an 8-tap Finite Impulse Response filter, explored through Verilog simulation and waveform analysis.",
    tags: ["Verilog HDL", "Icarus Verilog", "GTKWave", "RTL Design"],
    image: "/projects/fir-filter-placeholder.webp",
    assetAvailable: false,
    previewKind: "fir",
    accent: "rose",
  },
];
