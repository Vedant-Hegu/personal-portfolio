import ProjectsShowcase from "@/components/projects/projects-showcase";
import GitHubActivity from "@/components/projects/github-activity";
import RepositoryGallery from "@/components/projects/repository-gallery";
import NetworkBackground from "@/components/home/network-background";
import PortfolioNavigation from "@/components/home/portfolio-navigation";
import CopyEmailButton from "@/components/home/copy-email-button";

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-[28px] border border-white/[0.14] bg-[linear-gradient(145deg,rgba(255,255,255,0.105)_0%,rgba(255,255,255,0.035)_42%,rgba(255,255,255,0.055)_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-1px_0_rgba(255,255,255,0.035)] backdrop-blur-2xl backdrop-saturate-150 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.10),transparent_48%)]" />
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08050b] text-white selection:bg-fuchsia-400 selection:text-black">
      {/* Persistent animated background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08050b]">
        <NetworkBackground />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08050b] via-[#08050b]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08050b]/10 via-transparent to-[#08050b]/65" />
      </div>

      <div className="relative z-10">
        <PortfolioNavigation />

        {/* Hero */}
        <section className="flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-8xl">
            Building things
            <br />
            <span className="bg-gradient-to-r from-white via-fuchsia-200 to-purple-400 bg-clip-text text-transparent">
              beyond the ordinary.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-white/60 md:text-lg">
            Exploring the intersection of electronics, software and intelligent
            systems. Turning curious ideas into things that work.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,1),rgba(235,225,255,0.92))] px-7 py-3.5 text-sm font-semibold text-black shadow-[0_8px_28px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:scale-105"
            >
              Explore my work ↗
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/[0.2] bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.035))] px-7 py-3.5 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition hover:border-white/30 hover:bg-white/15"
            >
              Get to know me
            </a>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="editorial-section mx-auto max-w-6xl scroll-mt-24 px-6 py-28"
        >
          <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <p className="editorial-label text-fuchsia-200/60">
                04 / ABOUT
              </p>
              <h2 className="mt-7 text-4xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl">
                I build systems to understand
                <br />
                <span className="text-white/45">what makes them work.</span>
              </h2>
              <p className="mt-8 max-w-xl text-base leading-8 text-white/65">
                I'm an Electronics and Telecommunication engineering student at
                VIT Pune, interested in the intersection of hardware, software
                and intelligent systems.
              </p>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/65">
                From designing RTL modules and exploring SoC architectures to
                experimenting with reinforcement learning and edge AI, I enjoy
                working close to the system—understanding its behaviour,
                debugging its limitations and improving how it performs.
              </p>
              <blockquote className="editorial-quote max-w-xl text-base leading-8 text-white/60">
                <span className="editorial-quote-mark editorial-quote-open" aria-hidden="true">“</span>
                Understand the system. Question the behaviour. Build, test, and
                refine.
                <span className="editorial-quote-mark editorial-quote-close" aria-hidden="true">”</span>
              </blockquote>
            </div>

            <GlassCard className="p-8 md:p-9">
              <p className="text-xs tracking-[0.25em] text-fuchsia-200/60">
                AREAS I EXPLORE
              </p>
              <div className="mt-8 space-y-7">
                {[
                  ["01", "Electronics & Digital Design", "RTL · FPGA · Digital Systems · SoC Design"],
                  ["02", "Embedded & Edge Computing", "ESP32 · Embedded Systems · TinyML · IoT"],
                  ["03", "Artificial Intelligence", "Machine Learning · Deep Learning · Reinforcement Learning"],
                  ["04", "Software Engineering", "C++ · Python · Problem Solving"],
                ].map((item) => (
                  <div
                    key={item[0]}
                    className="flex gap-5 border-b border-white/10 pb-6 last:border-0 last:pb-0"
                  >
                    <span className="technical-meta pt-1 text-xs text-white/35">
                      {item[0]}
                    </span>
                    <div>
                        <h3 className="text-[15px] font-medium tracking-[-0.01em]">{item[1]}</h3>
                        <p className="mt-2 text-xs leading-5 text-white/55">{item[2]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="editorial-section scroll-mt-24 px-4 py-24 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <ProjectsShowcase />
            <GitHubActivity />
            <RepositoryGallery />
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="editorial-section mx-auto max-w-6xl scroll-mt-24 px-6 py-28"
        >
          <p className="editorial-label text-fuchsia-200/60">
            02 / CAPABILITIES
          </p>
          <h2 className="mt-6 text-4xl font-medium tracking-tight md:text-6xl">
            Tools of the trade.
            <br />
            <span className="text-white/45">Ideas into implementation.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55">
            Technologies and tools I've explored through coursework,
            experimentation and hands-on projects.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {[
              ["01", "Programming & Software", "C · C++ · Python · Django"],
              ["02", "Digital Design & Embedded Systems", "Verilog HDL · RTL Design · FSMs · AXI4-Lite · ESP32 · Arduino · TinyML"],
              ["03", "AI, ML & Reinforcement Learning", "PyTorch · TensorFlow · PPO · Gymnasium · CNNs · Reinforcement Learning"],
              ["04", "Engineering & Development Tools", "Git · GitHub · VS Code · Icarus Verilog · GTKWave · Yosys · KiCad · Multisim"],
            ].map((group) => (
              <GlassCard
                key={group[0]}
                className="p-8 transition duration-300 hover:border-fuchsia-300/30"
              >
                <p className="technical-meta flex items-center gap-3 text-xs text-fuchsia-200/60">
                  {group[0]}
                  <span className="h-px w-7 bg-fuchsia-200/35" aria-hidden="true" />
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight md:text-xl">
                  {group[1]}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  {group[2]}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section
          id="resume"
          className="editorial-section mx-auto max-w-6xl scroll-mt-24 px-6 py-28"
          aria-labelledby="resume-title"
        >
          <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <p className="editorial-label text-fuchsia-200/60">DOCUMENT / PDF</p>
              <h2 id="resume-title" className="mt-6 text-4xl font-medium tracking-tight md:text-6xl">
                Resume<span className="text-white/45">.</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/60">
                View the resume in a new tab or download the PDF for later.
              </p>

              <dl className="mt-8 grid max-w-xl grid-cols-1 gap-4 border-y border-white/10 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <dt className="editorial-label text-white/35">FILE</dt>
                  <dd className="technical-meta mt-2 break-all text-xs text-white/70">Vedant_Hegu_Resume.pdf</dd>
                </div>
                <div className="sm:text-right">
                  <dt className="editorial-label text-white/35">FORMAT</dt>
                  <dd className="technical-meta mt-2 text-xs text-white/70">PDF DOCUMENT</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/Vedant_Hegu_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,1),rgba(235,225,255,0.92))] px-6 py-3 text-sm font-semibold text-black shadow-[0_8px_28px_rgba(255,255,255,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:scale-[1.02]"
                >
                  View Resume
                </a>
                <a
                  href="/Vedant_Hegu_Resume.pdf"
                  download="Vedant_Hegu_Resume.pdf"
                  className="rounded-full border border-white/[0.2] bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.035))] px-6 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition hover:border-white/30 hover:bg-white/15"
                >
                  Download PDF
                </a>
              </div>
            </div>

            <div
              className="relative mx-auto flex aspect-[4/3] w-full max-w-[430px] items-center justify-center overflow-hidden rounded-[28px] border border-white/[0.12] bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.018))] shadow-[0_24px_70px_rgba(55,31,67,0.18),inset_0_1px_0_rgba(255,255,255,0.1)]"
              aria-hidden="true"
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="relative h-[82%] w-[54%] max-w-56 rotate-[1deg] rounded-[3px] border border-white/70 bg-[#f1eef3] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.34)] sm:p-6">
                <div className="h-1.5 w-1/2 rounded-full bg-[#b994c6]/75" />
                <div className="mt-3 h-1 w-4/5 rounded-full bg-[#211c24]/70" />
                <div className="mt-1.5 h-1 w-3/5 rounded-full bg-[#211c24]/35" />
                <div className="mt-5 h-px w-full bg-[#211c24]/15" />
                <div className="mt-4 grid grid-cols-[1fr_2.5fr] gap-x-3 gap-y-2">
                  <span className="h-1 rounded-full bg-[#b994c6]/70" />
                  <span className="h-1 rounded-full bg-[#211c24]/35" />
                  <span className="h-1 rounded-full bg-[#b994c6]/70" />
                  <span className="h-1 rounded-full bg-[#211c24]/25" />
                  <span className="h-1 rounded-full bg-[#b994c6]/70" />
                  <span className="h-1 rounded-full bg-[#211c24]/30" />
                </div>
                <div className="mt-5 h-px w-full bg-[#211c24]/15" />
                <div className="mt-4 space-y-2">
                  <span className="block h-1 w-full rounded-full bg-[#211c24]/25" />
                  <span className="block h-1 w-[88%] rounded-full bg-[#211c24]/25" />
                  <span className="block h-1 w-[72%] rounded-full bg-[#211c24]/25" />
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-[#211c24]/15 pt-3 sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="h-1 w-1/3 rounded-full bg-[#211c24]/25" />
                  <span className="technical-meta text-[7px] tracking-[0.16em] text-[#80658a]">PDF</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="editorial-section mx-auto max-w-6xl scroll-mt-24 px-6 py-32"
        >
          <GlassCard className="relative overflow-hidden p-8 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-[100px]" />
            <div className="relative">
              <p className="editorial-label text-fuchsia-200/60">
                05 / CONTACT
              </p>
              <h2 className="mt-8 text-5xl font-medium leading-tight tracking-tight md:text-7xl">
                Have something
                <br />
                <span className="text-white/45">interesting in mind?</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/60">
                Whether it's an engineering challenge, a collaborative project,
                or just an interesting conversation, I'd love to hear from you.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <CopyEmailButton />
                <a
                  href="mailto:vedanthegu36@gmail.com"
                  className="rounded-full border border-white/[0.2] bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.035))] px-7 py-3.5 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition hover:border-white/30 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-200/80"
                >
                  Send an email
                </a>
                <a
                  href="https://github.com/Vedant-Hegu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 bg-white/[0.08] px-7 py-3.5 text-sm text-white transition hover:border-fuchsia-200/35 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-200/80"
                >
                  GitHub ↗
                </a>
              </div>
              <p className="mt-16 border-t border-white/10 pt-7 text-xs text-white/45">
                Open to learning, building and collaborating.
              </p>
            </div>
          </GlassCard>
        </section>

        <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-white/40">
          Designed with curiosity. Built with intention.
        </footer>
      </div>
    </main>
  );
}


