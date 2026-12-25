"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { showcaseProjects, type ShowcaseProject } from "./projects-data";
import styles from "./projects-showcase.module.css";

function FirPreview() {
  return (
    <div className={styles.firPreview} aria-label="Temporary RTL FIR filter visual">
      <svg viewBox="0 0 1200 675" role="img" aria-label="FIR filter block diagram and input and output waveforms">
        <defs>
          <pattern id="fir-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d6bddf" strokeOpacity=".1" strokeWidth="1" />
          </pattern>
          <linearGradient id="fir-wave" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d9a8e8" stopOpacity=".24" />
            <stop offset="1" stopColor="#d9a8e8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1200" height="675" fill="url(#fir-grid)" />
        <g fill="#c9afd3" fontFamily="ui-monospace, SFMono-Regular, Consolas, monospace" fontSize="19" letterSpacing="3">
          <text x="58" y="66">SIGNAL PATH / 8-TAP FIR</text>
          <text x="58" y="118" fill="#92839a" fontSize="15" letterSpacing="1">RTL SIGNAL STUDY / TEMPORARY VISUAL</text>
        </g>
        <g transform="translate(70 170)">
          <rect x="0" y="28" width="102" height="66" rx="10" fill="#201825" stroke="#80628e" />
          <text x="24" y="68" fill="#ead9ee" fontFamily="monospace" fontSize="20">x[n]</text>
          <path d="M102 61 H144" stroke="#b790c6" strokeWidth="2" />
          {Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${144 + i * 100} 0)`}>
            <rect x="0" y="28" width="74" height="66" rx="9" fill="#17131b" stroke={i === 3 ? "#cda9db" : "#57465f"} />
            <text x="17" y="57" fill="#e8d7ee" fontFamily="monospace" fontSize="17">z^-1</text>
            <text x="10" y="119" fill="#9d84a8" fontFamily="monospace" fontSize="13">h{i}</text>
            <path d="M74 61 H100" stroke="#b790c6" strokeWidth="2" />
            <circle cx="87" cy="61" r="3" fill="#e0b9ee" />
          </g>)}
          <rect x="945" y="28" width="112" height="66" rx="10" fill="#201825" stroke="#80628e" />
          <text x="963" y="68" fill="#ead9ee" fontFamily="monospace" fontSize="20">y[n]</text>
        </g>
        <g transform="translate(70 360)">
          <text x="0" y="0" fill="#a994b0" fontFamily="monospace" fontSize="15" letterSpacing="2">INPUT</text>
          <path d="M0 98 H1050 M0 48 H1050 M0 148 H1050" stroke="#aa91b4" strokeOpacity=".18" />
          <path d="M0 98 L35 98 L50 42 L65 154 L82 69 L100 124 L122 85 L140 112 L160 93 L180 104 L205 98 L245 98 L260 42 L275 154 L292 69 L310 124 L332 85 L350 112 L370 93 L390 104 L415 98 L455 98 L470 42 L485 154 L502 69 L520 124 L542 85 L560 112 L580 93 L600 104 L625 98 L665 98 L680 42 L695 154 L712 69 L730 124 L752 85 L770 112 L790 93 L810 104 L835 98 L875 98 L890 42 L905 154 L922 69 L940 124 L962 85 L980 112 L1000 93 L1020 104 L1050 98" fill="none" stroke="#cc93dc" strokeWidth="3" />
          <text x="0" y="192" fill="#a994b0" fontFamily="monospace" fontSize="15" letterSpacing="2">OUTPUT / LOW-PASS RESPONSE</text>
          <path d="M0 285 H1050 M0 235 H1050 M0 335 H1050" stroke="#aa91b4" strokeOpacity=".18" />
          <path d="M0 285 C28 285 33 229 55 235 S86 327 110 320 S150 252 180 264 S215 303 245 299 S278 266 310 273 S345 294 375 292 S410 277 445 280 S480 289 510 288 S550 282 580 284 S620 287 650 286 S690 283 720 284 S760 286 790 285 S830 284 860 285 S900 286 930 285 S970 284 1000 285 S1030 285 1050 285" fill="url(#fir-wave)" stroke="#e0b9ee" strokeWidth="3" />
        </g>
        <g fill="#a994b0" fontFamily="ui-monospace, SFMono-Regular, Consolas, monospace" fontSize="13">
          <text x="1090" y="615" textAnchor="end">clk / rst / valid</text>
          <text x="1090" y="638" textAnchor="end" fill="#6d5b74">SIM / 08 TAPS</text>
        </g>
      </svg>
    </div>
  );
}

function WalkerPreview() {
  return (
    <svg className={styles.illustration} viewBox="0 0 1200 750" role="img" aria-label="Diagrammatic biped gait study with two walking poses">
      <defs>
        <pattern id="walker-grid" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="#d8c6e2" strokeOpacity=".075" />
        </pattern>
        <linearGradient id="walker-path" x1="0" x2="1">
          <stop stopColor="#b288ca" stopOpacity="0" />
          <stop offset=".5" stopColor="#d2a7e2" stopOpacity=".7" />
          <stop offset="1" stopColor="#b288ca" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="#100d13" />
      <rect width="1200" height="750" fill="url(#walker-grid)" />
      <path d="M100 530 C290 525 390 370 570 410 S880 595 1100 370" fill="none" stroke="url(#walker-path)" strokeWidth="2" strokeDasharray="7 12" />
      <path d="M92 590H1110" stroke="#d9c7e2" strokeOpacity=".2" />
      <path d="M92 595 C220 588 280 600 365 590 S510 578 590 591 S735 604 820 590 S980 582 1110 590" fill="none" stroke="#b997cb" strokeWidth="2" strokeOpacity=".7" />
      <g fill="#bca2c8" fontFamily="ui-monospace, monospace" fontSize="16" letterSpacing="3">
        <text x="76" y="80">BIPEDAL LOCOMOTION</text>
        <text x="76" y="111" fill="#82758a" fontSize="12" letterSpacing="2">POLICY STUDY / TEMPORARY VISUAL</text>
        <text x="76" y="650" fill="#837388" fontSize="12" letterSpacing="2">CONTACT PHASE</text>
        <text x="1110" y="650" fill="#837388" fontSize="12" textAnchor="end" letterSpacing="2">STANCE - SWING - STANCE</text>
      </g>
      <g transform="translate(395 0)" opacity=".34" stroke="#ad86bf" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M0 245L8 336L-32 438L-122 500L-188 500M8 336L81 423L156 454L225 454" />
        <path d="M-22 160L0 245L-74 290L-102 350" />
      </g>
      <g transform="translate(720 0)" stroke="#dfc6e8" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M0 230L20 327L95 408L185 444L245 444M20 327L-62 416L-135 482L-208 482" />
        <path d="M-14 148L0 230L-82 278L-110 340" />
      </g>
      <g fill="#dfc6e8">
        <circle cx="720" cy="230" r="18" /><circle cx="740" cy="327" r="13" /><circle cx="815" cy="408" r="13" />
        <circle cx="740" cy="327" r="13" /><circle cx="658" cy="416" r="13" /><circle cx="706" cy="148" r="15" />
      </g>
      <g fill="#130f16" stroke="#b997cb" strokeWidth="2">
        <circle cx="395" cy="245" r="18" /><circle cx="403" cy="336" r="13" /><circle cx="363" cy="438" r="13" />
        <circle cx="720" cy="230" r="18" /><circle cx="740" cy="327" r="13" /><circle cx="815" cy="408" r="13" />
      </g>
      <g fill="#d8c4e1" fontFamily="ui-monospace, monospace" fontSize="13" letterSpacing="2">
        <text x="840" y="220">HIP</text><text x="767" y="315">KNEE</text><text x="838" y="421">ANKLE</text>
      </g>
    </svg>
  );
}

function AxiPreview() {
  return (
    <svg className={styles.illustration} viewBox="0 0 1200 750" role="img" aria-label="Diagrammatic AXI4-Lite system-on-chip bus and peripheral map">
      <defs>
        <pattern id="axi-grid" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="#d7c4e4" strokeOpacity=".07" />
        </pattern>
        <linearGradient id="axi-bus" x1="0" x2="1">
          <stop stopColor="#aa82c3" />
          <stop offset=".5" stopColor="#e0c4ed" />
          <stop offset="1" stopColor="#a57ac0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="#0f0c13" />
      <rect width="1200" height="750" fill="url(#axi-grid)" />
      <g fill="#c3a5d2" fontFamily="ui-monospace, monospace" letterSpacing="3">
        <text x="76" y="80" fontSize="16">AXI4-LITE / SYSTEM MAP</text>
        <text x="76" y="111" fill="#83758b" fontSize="12" letterSpacing="2">ARCHITECTURE STUDY / TEMPORARY VISUAL</text>
      </g>
      <g stroke="url(#axi-bus)" fill="none" strokeWidth="4">
        <path d="M360 376H840" /><path d="M600 255V376" /><path d="M450 376V520" />
        <path d="M600 376V520" /><path d="M750 376V520" />
      </g>
      <g fill="#1b1520" stroke="#9275a1" strokeWidth="2">
        <rect x="80" y="330" width="280" height="92" rx="16" />
        <rect x="440" y="150" width="320" height="105" rx="17" />
        <rect x="840" y="330" width="280" height="92" rx="16" />
        <rect x="350" y="520" width="200" height="84" rx="14" />
        <rect x="500" y="520" width="200" height="84" rx="14" />
        <rect x="650" y="520" width="200" height="84" rx="14" />
      </g>
      <g fill="#eadcf0" fontFamily="ui-monospace, monospace" textAnchor="middle">
        <text x="220" y="370" fontSize="18">CPU / MASTER</text><text x="220" y="397" fill="#9b85a4" fontSize="12">AW - W - B - AR - R</text>
        <text x="600" y="195" fontSize="19">AXI4-LITE INTERCONNECT</text><text x="600" y="225" fill="#9b85a4" fontSize="12">ADDRESS / CONTROL / RESPONSE</text>
        <text x="980" y="370" fontSize="18">REGISTER BANK</text><text x="980" y="397" fill="#9b85a4" fontSize="12">MMIO WINDOW</text>
        <text x="450" y="570" fontSize="14">GPIO</text><text x="600" y="570" fontSize="14">TIMER</text><text x="750" y="570" fontSize="14">SRAM</text>
      </g>
      <g fill="#c7a8d5">
        <circle cx="360" cy="376" r="6" /><circle cx="840" cy="376" r="6" />
        <circle cx="450" cy="520" r="6" /><circle cx="600" cy="520" r="6" /><circle cx="750" cy="520" r="6" />
      </g>
      <g fill="#786582" fontFamily="ui-monospace, monospace" fontSize="12">
        <text x="80" y="660">0x0000</text><text x="840" y="660">0x1000</text>
        <text x="1090" y="660" textAnchor="end">BYTE-ADDRESSABLE / MEMORY-MAPPED</text>
      </g>
    </svg>
  );
}

function TemporaryVisual({ project }: { project: ShowcaseProject }) {
  if (project.previewKind === "walker") return <WalkerPreview />;
  if (project.previewKind === "axi") return <AxiPreview />;
  return <FirPreview />;
}

function ProjectWindow({
  project,
  position,
  onSelect,
  failed,
  onImageError,
}: {
  project: ShowcaseProject;
  position: "featured" | "left" | "right";
  onSelect: () => void;
  failed: boolean;
  onImageError: () => void;
}) {
  const isFeatured = position === "featured";
  const showTemporaryVisual = !project.assetAvailable || failed;
  const windowContents = (
    <span className={styles.frame}>
      {showTemporaryVisual ? (
        <TemporaryVisual project={project} />
      ) : (
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 62vw, 930px"
          className={styles.image}
          onError={onImageError}
          preload={isFeatured}
        />
      )}
      {isFeatured && <span className={styles.imageFade} />}
      {isFeatured && showTemporaryVisual && <span className={styles.tempLabel}>Temporary visual</span>}
      {!isFeatured && <span className={styles.windowTitle}>{project.title}</span>}
    </span>
  );

  if (isFeatured && project.href) {
    return (
      <Link
        className={`${styles.window} ${styles[position]} ${styles[project.accent]}`}
        style={{ animationDelay: `${Number(project.number) * 90}ms` }}
        href={project.href}
        aria-label={`Open case study: ${project.title}`}
      >
        {windowContents}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`${styles.window} ${styles[position]} ${styles[project.accent]}`}
      style={{ animationDelay: `${Number(project.number) * 90}ms` }}
      onClick={onSelect}
      aria-pressed={isFeatured}
      aria-label={`${isFeatured ? "Featured project" : "Feature project"}: ${project.title}`}
      tabIndex={isFeatured ? -1 : 0}
    >
      {windowContents}
    </button>
  );
}

export default function ProjectsShowcase({
  projects = showcaseProjects,
}: {
  projects?: ShowcaseProject[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const count = projects.length;
  if (count === 0) return null;

  const active = activeIndex % count;
  const previous = (active - 1 + count) % count;
  const next = (active + 1) % count;
  const visible = [...new Set([previous, active, next])].map((index) => ({
    index,
    position: index === active ? "featured" as const : index === previous ? "left" as const : "right" as const,
  }));
  const current = projects[active];

  function move(direction: -1 | 1) {
    setActiveIndex((index) => (index + direction + count) % count);
  }

  return (
    <section className={styles.showcase} aria-label="Selected projects">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>01 / Selected work · {current.number}</p>
        <h2>Built to be explored.</h2>
        <p>Experiments and engineering, seen from a closer angle.</p>
      </header>

      <div className={styles.stage} aria-live="polite">
        {visible.map(({ index, position }) => {
          const project = projects[index];
          return (
            <ProjectWindow
              key={project.id}
              project={project}
              position={position}
              onSelect={() => setActiveIndex(index)}
              failed={Boolean(failedImages[project.id])}
              onImageError={() => setFailedImages((currentState) => ({ ...currentState, [project.id]: true }))}
            />
          );
        })}
      </div>

      <footer className={styles.controls}>
        <div className={styles.activeInfo}>
          <p>{current.category}</p>
          <h3>{current.title}</h3>
          <p className={styles.activeDescription}>{current.description}</p>
          <div>{current.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <nav className={styles.navigation} aria-label="Choose featured project">
          <button type="button" className={styles.arrow} onClick={() => move(-1)} aria-label="Previous project">←</button>
          <div className={styles.dots}>
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                className={`${styles.dot} ${index === active ? styles.dotActive : ""}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${project.title}`}
                aria-current={index === active ? "true" : undefined}
              />
            ))}
          </div>
          <button type="button" className={styles.arrow} onClick={() => move(1)} aria-label="Next project">→</button>
        </nav>
      </footer>
    </section>
  );
}
