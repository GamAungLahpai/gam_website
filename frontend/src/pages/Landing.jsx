import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Footer from '../components/Footer.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import ProjectDetailModal from '../components/ProjectDetailModal.jsx';
import UrbanGoDetailModal from '../components/UrbanGoDetailModal.jsx';
import { useRef, useState } from 'react';

export default function Landing() {
  const [isVisaModalOpen, setIsVisaModalOpen] = useState(false);
  const [isUrbanGoModalOpen, setIsUrbanGoModalOpen] = useState(false);
  const visaCardBtnRef = useRef(null);
  const urbanGoCardBtnRef = useRef(null);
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

  return (
    <div className="min-h-screen font-sans">
      <Navbar />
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
        <Hero />

        <section id="projects" className="relative">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <div className="animate-fade-up">
              <h2 className="text-xl font-semibold text-white">Projects</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Selected work with a focus on system design, automation, and
                applied machine learning.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="h-full">
                <ProjectCard
                  title="Visa Application Process Simulator"
                  description="A discrete-event simulation system that models immigration visa workflows, analyzing queues, service efficiency, and processing performance."
                  tech={["Java", "JavaFX", "MVC Architecture", "JPA (Hibernate)", "MariaDB", "JUnit5", "Maven"]}
                  githubUrl="https://github.com/GamAungLahpai/migri_visa_process_simulator"
                  demoVideoSrc={`${import.meta.env.BASE_URL}VisaSimulator.mp4`}
                  demoLabel="Demo of project"
                  onOpen={() => setIsVisaModalOpen(true)}
                  openButtonRef={visaCardBtnRef}
                />
              </div>

              <div className="h-full">
                <ProjectCard
                  title="UrbanGo – City Events & Transport Companion"
                  description="A smart city web application that helps users discover events and plan public transport routes using real-time data across Finland’s capital region."
                  tech={[
                    "React",
                    "JavaScript",
                    "Tailwind CSS",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "JWT",
                    "REST API",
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
          </div>
        </section>

        <div id="about" className="h-px" />
        <div id="contact" className="h-px" />
      </main>
      <Footer />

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
    </div>
  );
}
