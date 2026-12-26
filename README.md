# Vedant Hegu — Personal Portfolio

An engineering portfolio about how hardware, software, and intelligent systems work together.

The site documents selected work across electronics, digital design, embedded systems, software engineering, and AI, with project case studies that explain the implementation as well as the result.

**[Visit the portfolio](https://vedant-hegu-portfolio.vercel.app)** · **[View the source](https://github.com/Vedant-Hegu/personal-portfolio)**

---

## Website preview

There is no full-page website screenshot in the repository yet. The files in `public/projects/` are project previews, not screenshots of the portfolio itself. To add a preview, capture the live site and commit that real screenshot; the image can then be embedded here using its committed relative path.

## About

This is an actively developed portfolio for presenting engineering projects and the decisions behind them. Its near-black interface, restrained purple accents, glass-inspired surfaces, and responsive layouts give the work a consistent visual frame. A purple Canvas 2D network sits behind the page, while selected projects open into dedicated case studies.

## Key features

- Responsive homepage with an animated network background and interactive project showcase.
- Featured engineering work with project-specific previews and direct case-study navigation.
- Live public-repository gallery backed by a Next.js route that fetches GitHub metadata and caches responses.
- Repository search across names and descriptions, language filtering, sorting by update date, stars, or name, and responsive progressive loading.
- Resume section with separate view and download actions for the PDF in `public/`.
- Contact actions and a link to the public GitHub profile.
- App Router metadata, canonical URL support, Open Graph and Twitter/X metadata, `sitemap.xml`, and `robots.txt`.

## Featured projects

### AXI4-Lite SoC Explorer

A 32-bit Verilog AXI4-Lite peripheral subsystem with a memory-mapped register bank, counter and interrupt logic, and GPIO. Its case study covers the architecture, register map, and simulation-based verification.

- [Portfolio case study](https://vedant-hegu-portfolio.vercel.app/projects/axi4-lite-soc-explorer)
- [GitHub repository](https://github.com/Vedant-Hegu/AXI4-Lite_SoC_Subsystem)

### Bipedal Walker RL

A PPO project for Gymnasium’s `BipedalWalker-v3`, documenting reward-shaping experiments and evaluation-based checkpoint selection.

- [Portfolio case study](https://vedant-hegu-portfolio.vercel.app/projects/bipedal-walker-rl)
- [GitHub repository](https://github.com/Vedant-Hegu/Bipedal_Walker_RL)

### 8-Tap FIR Filter

The homepage showcase includes an 8-tap FIR project with a temporary technical preview. The current portfolio source does not configure a dedicated case-study route or a repository link for it.

## Technology

- **Application:** Next.js App Router, React, and TypeScript
- **Styling:** Tailwind CSS 4, global CSS, and CSS Modules
- **Visuals:** Canvas 2D API for the animated network background; SVG for project-specific diagrams and previews
- **Images and fonts:** `next/image` and `next/font` with Geist and Geist Mono
- **Repository data:** GitHub REST API through a Next.js Route Handler; public repository metadata only, with no API token required
- **Tooling:** ESLint with `eslint-config-next`, TypeScript, and the React Compiler

## Project structure

```text
public/
├── projects/                         # Featured project preview images
└── Vedant_Hegu_Resume.pdf
src/
├── app/
│   ├── api/github-repos/route.ts     # Cached, paginated GitHub repository endpoint
│   ├── projects/                     # AXI4-Lite and Bipedal Walker case-study routes
│   ├── layout.tsx                    # Shared layout and site metadata
│   ├── page.tsx                      # Homepage sections
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── home/                         # Navigation, network background, contact action
│   └── projects/                     # Showcase, repository gallery, case-study UI
└── lib/
    └── site-metadata.ts              # Canonical URL helpers
```

## Getting started

### Prerequisites

- Node.js 20.9 or later
- npm

### Install and run locally

```powershell
git clone https://github.com/Vedant-Hegu/personal-portfolio.git
cd personal-portfolio
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Type-check, lint, and build

```powershell
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd run build
```

To serve the production build locally after building:

```powershell
npm.cmd run start
```

The repository does not define an automated test script.

## Environment

`NEXT_PUBLIC_SITE_URL` is optional for local development. Set it to the canonical site origin when deploying so metadata, canonical links, and sitemap entries can use absolute URLs.

Create `.env.local` with:

```dotenv
NEXT_PUBLIC_SITE_URL=https://vedant-hegu-portfolio.vercel.app
```

The GitHub repository gallery uses a public API endpoint and does not require a token.

## Deployment

The project is built with Next.js and can be deployed by importing the GitHub repository into Vercel. Connect the repository, configure `NEXT_PUBLIC_SITE_URL` for the production domain, and deploy; subsequent pushes can use Vercel’s Git integration for deployments and previews.

See [Vercel’s Next.js deployment documentation](https://vercel.com/docs/frameworks/nextjs).

## Case studies

- [AXI4-Lite SoC Explorer](https://vedant-hegu-portfolio.vercel.app/projects/axi4-lite-soc-explorer) — peripheral architecture, register map, transaction flow, and verification scope.
- [Bipedal Walker RL](https://vedant-hegu-portfolio.vercel.app/projects/bipedal-walker-rl) — PPO training, reward engineering, evaluation, and checkpoint selection.

The 8-Tap FIR Filter is featured on the homepage, but does not currently have a dedicated case-study page in this repository.

## Performance and accessibility

- The decorative network canvas is hidden from assistive technology, does not intercept pointer input, reduces its drawing workload on small screens, and respects `prefers-reduced-motion` and page visibility.
- Project imagery uses Next.js Image, and Geist fonts are loaded through `next/font`.
- The showcase and gallery use responsive layouts; gallery controls are native buttons and form controls with visible focus styling.

No benchmark or Lighthouse score is claimed here.

## Possible future work

These are opportunities, not implemented features or committed milestones:

- Add automated component and interaction tests.
- Add a genuine full-page portfolio screenshot after capturing and committing one.
- Add an FIR case study when the project source and verification material are available in the portfolio repository.

## License

There is no license file in this repository. No reuse license is currently specified.

## Contact

- [Portfolio](https://vedant-hegu-portfolio.vercel.app)
- [GitHub profile](https://github.com/Vedant-Hegu)
