import { useRef } from 'react';

export default function Hero() {
  const glowRef = useRef(null);
  const rafRef = useRef(0);
  const lastPosRef = useRef({ x: 0, y: 0 });

  function handlePointerMove(e) {
    if (!glowRef.current) return;
    if (e.pointerType !== 'mouse') return;

    const rect = e.currentTarget.getBoundingClientRect();
    lastPosRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const { x, y } = lastPosRef.current;

      // Center the glow around the cursor
      glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden"
      onPointerMove={handlePointerMove}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />
      <div className="pointer-events-none absolute -top-24 left-[-120px] -z-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -top-28 right-[-120px] -z-10 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl md:block motion-reduce:hidden"
        style={{ transform: 'translate3d(50%, 35%, 0)' }}
      />

      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-5xl items-center px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div className="animate-fade-up">
            <p className="text-sm font-medium text-slate-300">Hi, I’m</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Gam Aung
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
              <span className="font-medium text-slate-100">
                Software Engineering & Machine Learning Student
              </span>
            </p>
            <p className="mt-4 max-w-xl text-slate-300">
              IT student at Metropolia University of Applied Sciences (Finland),
              passionate about building practical software and learning through
              real projects.
            </p>
            <p className="mt-4 max-w-xl text-slate-300">
              I’m especially interested in applied machine learning, clean
              architecture, and designing systems that stay maintainable as they
              grow.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-md motion-reduce:hover:translate-y-0"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/15 hover:ring-white/20 motion-reduce:hover:translate-y-0"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="animate-fade md:translate-y-6 md:justify-self-end">
            <div className="rounded-full bg-white/5 p-2 shadow-sm ring-1 ring-white/10">
              <img
                src="/profile.png"
                alt="Gam profile"
                width="168"
                height="168"
                className="h-36 w-36 rounded-full object-cover object-[50%_20%] shadow-sm ring-1 ring-white/10 transition duration-300 hover:scale-[1.02] sm:h-40 sm:w-40 motion-reduce:transition-none"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 animate-fade-up text-xs text-slate-400 [animation-delay:120ms]">
          Based in Finland • Open to internships
        </div>

        <div id="about" className="h-px" />
        <div id="projects" className="h-px" />
        <div id="contact" className="h-px" />
      </div>
    </section>
  );
}
