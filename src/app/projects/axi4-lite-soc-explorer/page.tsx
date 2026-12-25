import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site-metadata";
import CaseStudyPage from "@/components/projects/case-study/case-study-page";
import { axi4LiteCaseStudy } from "@/components/projects/case-study/axi4-lite-content";

export const metadata: Metadata = {
  title: "AXI4-Lite SoC Explorer | Project Case Study",
  description:
    "A Verilog AXI4-Lite peripheral subsystem with memory-mapped registers, programmable counter and interrupt logic, GPIO, and simulation-based verification.",
  alternates: { canonical: canonicalUrl("/projects/axi4-lite-soc-explorer") },
  openGraph: {
    title: "AXI4-Lite SoC Explorer | Project Case Study",
    description:
      "RTL architecture, register map, AXI4-Lite transaction flow, and verification scope.",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "AXI4-Lite SoC Explorer | Project Case Study",
    description:
      "RTL architecture, register map, AXI4-Lite transaction flow, and verification scope.",
  },
};

export default function Axi4LiteSocExplorerCaseStudyRoute() {
  return <CaseStudyPage study={axi4LiteCaseStudy} />;
}
