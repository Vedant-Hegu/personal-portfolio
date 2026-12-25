import Image from "next/image";
import Link from "next/link";
import TrainingArchitecture from "./training-architecture";
import Axi4LiteArchitecture from "./axi4-lite-architecture";
import RegisterMap from "./register-map";
import type { CaseStudyContent } from "./case-study-content";
import styles from "./case-study.module.css";

export default function CaseStudyPage({ study }: { study: CaseStudyContent }) {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <nav className={styles.topNav} aria-label="Project navigation">
          <Link href="/#projects" className={styles.backLink}><span aria-hidden="true">←</span> All projects</Link>
          <span className={styles.navMark}>CASE FILE / {study.category}</span>
        </nav>

        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>PROJECT {study.projectNumber ?? "01"} <span /> {study.discipline ?? "REINFORCEMENT LEARNING"}</p>
            <h1>{study.title}<span className={styles.period}>.</span></h1>
            <p className={styles.summary}>{study.summary}</p>
            <div className={styles.tags} aria-label="Project technologies and topics">
              {study.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <ul className={styles.technicalSummary} aria-label="Technical approach">
              {(study.technicalSummary ?? [
                { label: "Policy", value: "PPO optimization" },
                { label: "Reward", value: "Custom gait shaping" },
                { label: "Selection", value: "Evaluation checkpoint" },
              ]).map((item) => (
                <li key={item.label}><span>{item.label}</span><strong>{item.value}</strong></li>
              ))}
            </ul>
            <div className={styles.heroActions}>
              <a className={styles.primaryLink} href={study.repositoryUrl} target="_blank" rel="noreferrer">Explore repository <span aria-hidden="true">↗</span></a>
              <a className={styles.secondaryLink} href="#overview">Read the case study <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <Image src={study.image} alt={study.imageAlt} fill preload sizes="(max-width: 900px) 100vw, 52vw" />
            <figcaption><span>{study.heroCaption?.[0] ?? "SIMULATION STUDY"}</span><span>{study.heroCaption?.[1] ?? "GYMNASIUM / BOX2D"}</span></figcaption>
          </figure>
        </header>

        {study.overview ? (
          <section className={styles.overview} id="overview" aria-labelledby="overview-title">
            <div className={styles.sectionIndex}><span>01</span><span>Overview</span></div>
            <div className={styles.overviewBody}>
              <h2 id="overview-title">{study.overview.title}</h2>
              {study.overview.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <aside className={styles.factPanel} aria-label="Project facts">
              {study.overview.facts.map((fact) => <p key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></p>)}
            </aside>
          </section>
        ) : (
          <section className={styles.overview} id="overview" aria-labelledby="overview-title">
            <div className={styles.sectionIndex}><span>01</span><span>Overview</span></div>
            <div className={styles.overviewBody}>
              <h2 id="overview-title">A control problem, expressed as a walking task.</h2>
              <p>BipedalWalker-v3 models a two-dimensional walker moving over procedurally varied terrain. Its body, joints, and feet interact through physics, so the controller must coordinate forward progress with balance over time.</p>
              <p>Reinforcement learning fits this setup because the policy can improve through repeated action, observation, and reward feedback. The engineering question was how to guide that learning toward a stable, upright gait without making the reward signal harder to optimize.</p>
            </div>
            <aside className={styles.factPanel} aria-label="Environment facts">
              <p><span>Environment</span><strong>BipedalWalker-v3</strong></p>
              <p><span>Control</span><strong>Continuous joint actions</strong></p>
              <p><span>Learning method</span><strong>PPO policy optimization</strong></p>
            </aside>
          </section>
        )}

        <section className={styles.architectureSection} aria-labelledby="architecture-heading">
          <div className={styles.sectionHeading}>
            <div className={styles.sectionIndex}><span>02</span><span>System design</span></div>
            <h2 id="architecture-heading">{study.architecture?.title ?? "The policy learns inside a measured loop."}</h2>
            <p>{study.architecture?.description ?? "Actions change the simulated walker; feedback and reward update the policy. Evaluation and checkpoint selection run as a separate path."}</p>
          </div>
          {study.architecture?.kind === "axi4-lite" ? <Axi4LiteArchitecture /> : <TrainingArchitecture />}
        </section>

        {study.registerMap && <RegisterMap entries={study.registerMap} />}

        <section className={styles.story} aria-label="Implementation and engineering decisions">
          {study.sections.filter((section) => section.id !== "overview").map((section) => (
            <article className={styles.storySection} id={section.id} key={section.id}>
              <div className={styles.sectionIndex}><span>{section.index}</span><span>{section.eyebrow}</span></div>
              <div className={styles.storyBody}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.decisions && (
                  <dl className={styles.rewardDecisions} aria-label="Reward engineering decisions">
                    {section.decisions.map((decision, index) => (
                      <div className={styles.rewardDecision} key={decision.title}>
                        <dt><span>{String(index + 1).padStart(2, "0")}</span>{decision.title}</dt>
                        <dd>{decision.detail}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className={styles.result} aria-labelledby="result-title">
          <div>
            <p className={styles.resultLabel}>{study.result?.label ?? "BEST PHASE 2 EVALUATION REWARD ACROSS 10 EPISODES"}</p>
            <h2 id="result-title">{study.result?.value ?? <>277.4 <span>± 1.9</span></>}</h2>
            <p className={styles.resultCaption}>{study.result?.caption ?? "Reported mean ± standard deviation for the best posture-shaped round."}</p>
          </div>
          <div className={styles.resultNote}>
            <span className={styles.resultRule} />
            <p>{study.result?.note ?? "Evaluation stayed distinct from training reward: the stricter lift-and-stride phase showed unstable training rewards and did not replace this best Phase 2 evaluation checkpoint."}</p>
          </div>
        </section>

        <section className={styles.tech} aria-labelledby="tech-heading">
          <div className={styles.sectionIndex}><span>04</span><span>Toolchain</span></div>
          <div className={styles.techBody}>
            <h2 id="tech-heading">{study.technologies ? "Technologies across RTL and the explorer." : "Built with a focused Python stack."}</h2>
            <div className={styles.techList}>
              {(study.technologies ?? ["Python", "Gymnasium", "BipedalWalker-v3", "Stable-Baselines3", "PPO", "PyTorch", "MoviePy"]).map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <p>{study.technologyNote ?? "MoviePy is listed in the repository for training-progress montage generation. PyTorch is used through Stable-Baselines3."}</p>
          </div>
        </section>

        <footer className={styles.footer}>
          <div><p className={styles.kicker}>CONTINUE EXPLORING</p><h2>Inspect the work behind the result.</h2></div>
          <div className={styles.footerActions}>
            <a className={styles.primaryLink} href={study.repositoryUrl} target="_blank" rel="noreferrer">Open GitHub repository <span aria-hidden="true">↗</span></a>
            {study.previousProject && <Link className={styles.secondaryLink} href={study.previousProject.href}><span aria-hidden="true">←</span> {study.previousProject.title}</Link>}
            {study.nextProject && <Link className={styles.secondaryLink} href={study.nextProject.href}>{study.nextProject.title} <span aria-hidden="true">→</span></Link>}
            <Link className={styles.secondaryLink} href="/#projects"><span aria-hidden="true">←</span> Back to all projects</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
