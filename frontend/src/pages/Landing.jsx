import ProjectCard from '../components/ProjectCard.jsx';
import ProjectDetailModal from '../components/ProjectDetailModal.jsx';
import UrbanGoDetailModal from '../components/UrbanGoDetailModal.jsx';
import NoteVaultDetailModal from '../components/NoteVaultDetailModal.jsx';
import { useEffect, useRef, useState } from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/icons.jsx';

export default function Landing() {
  const emailAddress = 'gamt@metropolia.fi';
  const cvUrl = `${import.meta.env.BASE_URL}CV_Twe_He_Gam_Aung.pdf`;
  const [isVisaModalOpen, setIsVisaModalOpen] = useState(false);
  const [isUrbanGoModalOpen, setIsUrbanGoModalOpen] = useState(false);
  const [isNoteVaultModalOpen, setIsNoteVaultModalOpen] = useState(false);
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const emailCopyTimerRef = useRef(null);
  const visaCardBtnRef = useRef(null);
  const urbanGoCardBtnRef = useRef(null);
  const noteVaultCardBtnRef = useRef(null);
  const profileSrc = `${import.meta.env.BASE_URL}profile.png`;
  const pageGlowRef = useRef(null);
  const pageRafRef = useRef(0);
  const pageLastPosRef = useRef({ x: 0, y: 0 });

  function handlePagePointerMove(e) {
    if (!pageGlowRef.current) return;
    if (e.pointerType !== 'mouse') return;

    const rect = e.currentTarget.getBoundingClientRect();
    pageLastPosRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    if (pageRafRef.current) return;
    pageRafRef.current = requestAnimationFrame(() => {
      pageRafRef.current = 0;
      const { x, y } = pageLastPosRef.current;
      pageGlowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }

  useEffect(() => {
    return () => {
      if (emailCopyTimerRef.current) {
        window.clearTimeout(emailCopyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const input = document.createElement('input');
        input.value = emailAddress;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }

      setIsEmailCopied(true);
      if (emailCopyTimerRef.current) window.clearTimeout(emailCopyTimerRef.current);
      emailCopyTimerRef.current = window.setTimeout(() => setIsEmailCopied(false), 1600);
    } catch {
      // If copy fails, fall back to opening the mail client.
      window.location.href = `mailto:${emailAddress}`;
    }
  }

  return (
    <div className="min-h-screen font-sans">
      <main className="relative isolate overflow-hidden" onPointerMove={handlePagePointerMove}>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />
        <div className="pointer-events-none absolute -top-24 left-[-120px] -z-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -top-28 right-[-120px] -z-10 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />
        <div
          ref={pageGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 -z-10 hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl md:block motion-reduce:hidden"
          style={{ transform: 'translate3d(50%, 35%, 0)' }}
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 lg:grid-cols-[380px_1fr] lg:gap-16">
          <aside className="md:sticky md:top-16 md:self-start md:max-h-[calc(100svh-64px)] md:overflow-auto">
            <div className="animate-fade-up">
              <div className="w-fit rounded-full bg-white/5 p-2 ring-1 ring-white/10">
                <img
                  src={profileSrc}
                  alt="Gam Aung profile"
                  width="176"
                  height="176"
                  className="h-28 w-28 rounded-full object-cover object-[50%_20%] ring-1 ring-white/10 sm:h-32 sm:w-32"
                  loading="eager"
                />
              </div>

              <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Gam Aung
              </h1>
              <p className="mt-3 text-base text-slate-300 sm:text-lg">
                <span className="font-medium text-slate-100">Software Engineering Student | Machine Learning</span>
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Building practical systems with clean architecture, DevOps practices, and real-world impact.
              </p>

              <nav className="mt-10" aria-label="Sections">
                <ul className="space-y-4 text-xs font-medium tracking-[0.18em] text-slate-400">
                  {[
                    { label: 'ABOUT', href: '#about' },
                    { label: 'PROJECTS', href: '#projects' },
                    { label: 'EXPERIENCE', href: '#experience' },
                  ].map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-4 no-underline transition-colors hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                      >
                        <span className="h-px w-10 bg-slate-600/70 transition-all duration-200 group-hover:w-14 group-hover:bg-slate-300/80" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-10 flex items-center gap-4 text-slate-300">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-lg p-2 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                  aria-label={`Copy email address: ${emailAddress}`}
                  title={`Copy ${emailAddress}`}
                >
                  <MailIcon className="h-5 w-5" />
                </button>
                <a
                  href="https://github.com/GamAungLahpai"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg p-2 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/twe-he-gam-aung-57a380254/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg p-2 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>

                <div aria-live="polite" className="ml-1">
                  {isEmailCopied && (
                    <span className="inline-flex items-center rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10">
                      Email copied
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={cvUrl}
                  download
                  className="inline-flex items-center justify-center rounded-lg bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                >
                  Download CV
                </a>
              </div>
            </div>
          </aside>

          <div className="space-y-20">
            <section id="about" className="scroll-mt-28 animate-fade-up">
              <h2 className="sr-only">About</h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                <p className="max-w-2xl">
                  I am a Software Engineering student at Metropolia University of Applied Sciences, Finland, specializing in Machine
                  Learning. I have hands-on experience in full-stack development, DevOps, and system design, with a focus on
                  building practical and scalable applications.
                </p>
                <p className="max-w-2xl">
                  My work includes developing CI/CD pipelines using Jenkins and Docker, integrating real-time APIs, and designing
                  structured systems using clean architecture principles. I enjoy solving real-world problems through efficient and
                  maintainable software solutions.
                </p>
                <p className="max-w-2xl">
                  I am particularly interested in building scalable systems and continuously improving my technical skills. My goal
                  is to grow into an engineer who can design and deliver reliable, high-quality software in real-world environments.
                </p>
                <p className="pt-2 text-sm text-slate-400">Based in Finland • Open to internships</p>
              </div>
            </section>

            <div className="flex items-center gap-4" aria-hidden="true">
              <div className="h-px flex-1 bg-white/10" />
              <div className="text-[11px] font-semibold tracking-[0.24em] text-slate-200/90">PROJECTS</div>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <section id="projects" className="scroll-mt-28 animate-fade-up [animation-delay:160ms]">
              <h2 className="sr-only">Projects</h2>

              <div className="space-y-10">
                <div className="md:flex md:gap-10">
                  <div className="mb-3 text-xs font-medium tracking-wide text-slate-400 md:mb-0 md:w-44 md:shrink-0 md:pt-2">
                    Jan 2026 — Present
                  </div>
                  <div className="md:flex-1">
                    <ProjectCard
                      title="NoteVault – DevOps-Driven Note Management System"
                      description="A desktop note management application focused on applying real-world DevOps practices, including CI/CD automation, testing, and containerized deployment for scalable and maintainable software systems."
                      tech={['Java', 'JavaFX', 'JPA (Hibernate)', 'MariaDB', 'Docker', 'Jenkins']}
                      githubUrl="https://github.com/SandipFromPokhara/software-engineering-project"
                      demoImageSrc={`${import.meta.env.BASE_URL}NoteVault.png`}
                      demoImageAlt="NoteVault project preview"
                      demoLabel="Preview"
                      onOpen={() => setIsNoteVaultModalOpen(true)}
                      openButtonRef={noteVaultCardBtnRef}
                    />
                    <p className="mt-2 text-xs text-slate-400">Note: repository is private until completion.</p>
                  </div>
                </div>

                <div className="md:flex md:gap-10">
                  <div className="mb-3 text-xs font-medium tracking-wide text-slate-400 md:mb-0 md:w-44 md:shrink-0 md:pt-2">
                    Oct — Dec 2025
                  </div>
                  <div className="md:flex-1">
                    <ProjectCard
                      title="UrbanGo – City Events & Transport Companion"
                      description="A full-stack web application that enables users to discover local events and plan public transport routes using real-time data and AI-powered recommendations."
                      tech={[
                        "React",
                        "JavaScript",
                        "Tailwind CSS",
                        "Node.js",
                        "Express.js",
                        "MongoDB",
                        "JWT",
                        "REST API",
                        "Gemini API",
                        "External APIs (HSL, Events, Weather)",
                      ]}
                      githubUrl="https://github.com/SandipFromPokhara/urban-go"
                      demoVideoSrc={`${import.meta.env.BASE_URL}UrbanGo.mp4`}
                      demoLabel="Demo of project"
                      onOpen={() => setIsUrbanGoModalOpen(true)}
                      openButtonRef={urbanGoCardBtnRef}
                    />
                  </div>
                </div>

                <div className="md:flex md:gap-10">
                  <div className="mb-3 text-xs font-medium tracking-wide text-slate-400 md:mb-0 md:w-44 md:shrink-0 md:pt-2">
                    Aug — Oct 2025
                  </div>
                  <div className="md:flex-1">
                    <ProjectCard
                      title="Visa Application Process Simulator"
                      description="A simulation system designed to model Finnish immigration visa processing workflows. It analyzes application flow, identifies delays, and evaluates overall system efficiency through realistic process modeling."
                      tech={["Java", "JavaFX", "MVC Architecture", "JPA (Hibernate)", "MariaDB", "JUnit5", "Maven"]}
                      githubUrl="https://github.com/GamAungLahpai/migri_visa_process_simulator"
                      demoVideoSrc={`${import.meta.env.BASE_URL}VisaSimulator.mp4`}
                      demoLabel="Demo of project"
                      onOpen={() => setIsVisaModalOpen(true)}
                      openButtonRef={visaCardBtnRef}
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="flex items-center gap-4" aria-hidden="true">
              <div className="h-px flex-1 bg-white/10" />
              <div className="text-[11px] font-semibold tracking-[0.24em] text-slate-200/90">EXPERIENCE</div>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <section id="experience" className="scroll-mt-28 animate-fade-up [animation-delay:200ms]">
              <h2 className="sr-only">Experience</h2>

              <div className="space-y-10">
                <div className="md:flex md:gap-10">
                  <div className="mb-3 text-xs font-medium tracking-wide text-slate-400 md:mb-0 md:w-44 md:shrink-0 md:pt-2">
                    2018 — 2021
                  </div>
                  <div className="md:flex-1">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold text-white">
                            Field Researcher
                            <span className="text-slate-400"> · </span>
                            <a
                              href="https://kachinlandrc.org/"
                              target="_blank"
                              rel="noreferrer"
                              className="text-slate-200 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/40"
                            >
                              Kachinland Research Center
                            </a>
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            Conducted field research in social science projects involving data collection, interviews, and
                            analysis. Built strong communication, teamwork, and problem-solving skills in a real-world research
                            environment.
                          </p>
                        </div>

                        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10">
                          Experience
                        </span>
                      </div>

                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
                        <li>Conducted field data collection (interviews, surveys)</li>
                        <li>Developed analytical and problem-solving skills</li>
                        <li>Collaborated with research teams</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="md:flex md:gap-10">
                  <div className="mb-3 text-xs font-medium tracking-wide text-slate-400 md:mb-0 md:w-44 md:shrink-0 md:pt-2">
                    May — Aug 2025
                  </div>
                  <div className="md:flex-1">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold text-white">
                            Volunteer
                            <span className="text-slate-400"> · </span>
                            <a
                              href="https://kachincommunityfinland.org/index.php"
                              target="_blank"
                              rel="noreferrer"
                              className="text-slate-200 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/40"
                            >
                              Kachin Community Finland (Helsinki)
                            </a>
                          </h3>
                        </div>

                        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10">
                          Volunteer
                        </span>
                      </div>

                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
                        <li>Organized large-scale cultural event (150+ participants)</li>
                        <li>Managed logistics and coordination</li>
                        <li>Worked with multiple stakeholders</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <ProjectDetailModal
        isOpen={isVisaModalOpen}
        onClose={() => setIsVisaModalOpen(false)}
        initialFocusRef={visaCardBtnRef}
      />

      <UrbanGoDetailModal
        isOpen={isUrbanGoModalOpen}
        onClose={() => setIsUrbanGoModalOpen(false)}
        initialFocusRef={urbanGoCardBtnRef}
      />

      <NoteVaultDetailModal
        isOpen={isNoteVaultModalOpen}
        onClose={() => setIsNoteVaultModalOpen(false)}
        initialFocusRef={noteVaultCardBtnRef}
      />
    </div>
  );
}
