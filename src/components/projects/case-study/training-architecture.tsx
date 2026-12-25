import styles from "./case-study.module.css";

export default function TrainingArchitecture() {
  return (
    <figure className={styles.architecture} tabIndex={0} aria-label="Scrollable training and evaluation architecture diagram">
      <svg viewBox="0 0 1120 700" role="img" aria-labelledby="architecture-title architecture-description">
        <title id="architecture-title">PPO training and evaluation architecture</title>
        <desc id="architecture-description">
          The environment produces observations for the PPO policy. The policy outputs joint actions to the environment, which returns feedback and reward to the training loop. A separate evaluation flow uses EvalCallback to compare policies and save the best checkpoint.
        </desc>
        <defs>
          <marker id="case-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0 0L9 4.5L0 9Z" fill="#c6a1d2" />
          </marker>
          <marker id="case-arrow-muted" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0 0L9 4.5L0 9Z" fill="#807286" />
          </marker>
        </defs>
        <text x="48" y="44" className={styles.diagramEyebrow}>TRAINING LOOP / CONTINUOUS CONTROL</text>
        <g>
          <rect x="48" y="86" width="190" height="92" rx="10" />
          <text x="143" y="123" textAnchor="middle" className={styles.diagramTitle}>Environment</text>
          <text x="143" y="150" textAnchor="middle" className={styles.diagramSmall}>BipedalWalker-v3</text>

          <rect x="318" y="86" width="180" height="92" rx="10" />
          <text x="408" y="123" textAnchor="middle" className={styles.diagramTitle}>Observation</text>
          <text x="408" y="150" textAnchor="middle" className={styles.diagramSmall}>walker state</text>

          <rect x="578" y="86" width="190" height="92" rx="10" />
          <text x="673" y="123" textAnchor="middle" className={styles.diagramTitle}>PPO policy</text>
          <text x="673" y="150" textAnchor="middle" className={styles.diagramSmall}>Stable-Baselines3</text>

          <rect x="848" y="86" width="220" height="92" rx="10" />
          <text x="958" y="123" textAnchor="middle" className={styles.diagramTitle}>Joint action</text>
          <text x="958" y="150" textAnchor="middle" className={styles.diagramSmall}>continuous control</text>

          <path d="M238 132H307M498 132H567M768 132H837" markerEnd="url(#case-arrow)" />
          <text x="273" y="115" textAnchor="middle" className={styles.diagramFlow}>observe</text>
          <text x="533" y="115" textAnchor="middle" className={styles.diagramFlow}>input</text>
          <text x="803" y="115" textAnchor="middle" className={styles.diagramFlow}>act</text>

          <path d="M958 178V245H150V188" markerEnd="url(#case-arrow)" />
          <text x="555" y="260" textAnchor="middle" className={styles.diagramFlow}>apply action · physics step</text>
          <text x="550" y="232" textAnchor="middle" className={styles.diagramFlow}>action advances the simulated environment</text>

          <rect x="290" y="286" width="225" height="86" rx="10" />
          <text x="402" y="321" textAnchor="middle" className={styles.diagramTitle}>Environment feedback</text>
          <text x="402" y="348" textAnchor="middle" className={styles.diagramSmall}>next state · episode status</text>

          <rect x="605" y="286" width="190" height="86" rx="10" />
          <text x="700" y="321" textAnchor="middle" className={styles.diagramTitle}>Reward signal</text>
          <text x="700" y="348" textAnchor="middle" className={styles.diagramSmall}>task + wrapper terms</text>

          <rect x="855" y="286" width="213" height="86" rx="10" />
          <text x="961" y="321" textAnchor="middle" className={styles.diagramTitle}>Training update</text>
          <text x="961" y="348" textAnchor="middle" className={styles.diagramSmall}>PPO improves its policy</text>

          <path d="M150 178V329H280M515 329H595M795 329H845" markerEnd="url(#case-arrow)" />
          <text x="220" y="315" textAnchor="middle" className={styles.diagramFlow}>transition</text>
          <text x="555" y="315" textAnchor="middle" className={styles.diagramFlow}>score</text>
          <text x="820" y="315" textAnchor="middle" className={styles.diagramFlow}>optimize</text>
          <path d="M961 286V211H673V188" markerEnd="url(#case-arrow-muted)" />
          <text x="827" y="198" textAnchor="middle" className={styles.diagramFlow}>updated policy</text>
        </g>

        <line x1="48" y1="426" x2="1068" y2="426" className={styles.diagramDivider} />
        <text x="48" y="465" className={styles.diagramEyebrow}>EVALUATION / CHECKPOINT SELECTION</text>
        <g className={styles.diagramEval}>
          <rect x="48" y="500" width="225" height="104" rx="10" />
          <text x="160" y="541" textAnchor="middle" className={styles.diagramTitle}>Policy snapshot</text>
          <text x="160" y="569" textAnchor="middle" className={styles.diagramSmall}>candidate model</text>

          <rect x="345" y="500" width="215" height="104" rx="10" />
          <text x="452" y="541" textAnchor="middle" className={styles.diagramTitle}>EvalCallback</text>
          <text x="452" y="569" textAnchor="middle" className={styles.diagramSmall}>evaluation episodes</text>

          <rect x="635" y="500" width="200" height="104" rx="10" />
          <text x="735" y="541" textAnchor="middle" className={styles.diagramTitle}>Compare score</text>
          <text x="735" y="569" textAnchor="middle" className={styles.diagramSmall}>evaluation reward</text>

          <rect x="910" y="500" width="158" height="104" rx="10" />
          <text x="989" y="541" textAnchor="middle" className={styles.diagramTitle}>Best model</text>
          <text x="989" y="569" textAnchor="middle" className={styles.diagramSmall}>checkpoint saved</text>

          <path d="M273 552H334M560 552H624M835 552H899" markerEnd="url(#case-arrow)" />
          <text x="303" y="537" textAnchor="middle" className={styles.diagramFlow}>evaluate</text>
          <text x="592" y="537" textAnchor="middle" className={styles.diagramFlow}>compare</text>
          <text x="867" y="537" textAnchor="middle" className={styles.diagramFlow}>save best</text>
        </g>
      </svg>
      <figcaption>Training follows the environment feedback loop; evaluation runs alongside it to select and save the best observed policy.</figcaption>
    </figure>
  );
}
