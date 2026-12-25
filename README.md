# Vedant Hegu — Personal Portfolio

A portfolio exploring how hardware, software, and intelligent systems work together.

It brings together work across electronics, digital design, embedded systems, software engineering, and AI.

> **Live website:** _Add the deployed URL here._

---

## About

This portfolio is a place to document engineering work and the decisions behind it. Its dark, cinematic visual identity pairs a purple network background with glass-inspired surfaces and responsive layouts. Selected projects are presented through dedicated technical case studies.

## Featured engineering work

### AXI4-Lite SoC Subsystem

A 32-bit Verilog AXI4-Lite subsystem with memory-mapped registers, a programmable counter and interrupt block, and GPIO. The portfolio case study covers its architecture, register map, and simulation-based verification.

- [GitHub repository](https://github.com/Vedant-Hegu/AXI4-Lite_SoC_Subsystem)
- Portfolio route: `/projects/axi4-lite-soc-explorer`

### Bipedal Walker RL

A PPO training project for Gymnasium’s `BipedalWalker-v3` environment, with custom reward shaping and evaluation-based best-checkpoint selection.

- [GitHub repository](https://github.com/Vedant-Hegu/Bipedal_Walker_RL)
- Portfolio route: `/projects/bipedal-walker-rl`

### 8-Tap FIR Filter

An 8-tap Verilog RTL filter presented with simulation and waveform analysis using Icarus Verilog and GTKWave.

- A GitHub repository URL and dedicated case-study route are not configured in the portfolio source.

## Features

- Interactive featured-project showcase
- Public GitHub repository gallery with search, language filtering, and sorting
- Dedicated case studies for selected projects
- Responsive layouts for desktop and mobile
- Resume viewing and download
- Email and GitHub contact links
- Search metadata, `robots.txt`, and a generated sitemap

## Technology stack

- **Framework:** Next.js App Router, React, and TypeScript
- **Styling:** Tailwind CSS and CSS Modules
- **Visuals:** Canvas 2D API for the animated network background
- **Platform features:** Next.js Image and Font optimization, plus a server-side route for the public GitHub API
- **Tooling:** React Compiler

## Project structure

```text
public/
├── projects/                  # Project preview images
└── Vedant_Hegu_Resume.pdf
src/
├── app/                       # Pages, metadata, and API routes
├── components/
│   ├── home/                  # Homepage interactive components
│   └── projects/              # Showcase, repository gallery, case studies
└── lib/                       # Shared site metadata helpers
```

## Getting started

```powershell
git clone https://github.com/Vedant-Hegu/personal-portfolio.git
cd personal-portfolio
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and validation

```powershell
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd run build
```

## Deployment

The portfolio can be deployed to [Vercel](https://vercel.com/docs/frameworks/nextjs). Set `NEXT_PUBLIC_SITE_URL` to the deployed site origin to enable absolute canonical URLs and sitemap entries.

## Contact

- [GitHub](https://github.com/Vedant-Hegu)
- [Email](mailto:vedanthegu36@gmail.com)
