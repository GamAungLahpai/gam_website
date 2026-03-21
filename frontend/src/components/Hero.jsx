export default function Hero() {
  const profileSrc = `${import.meta.env.BASE_URL}profile.png`;

  return (
    <section id="home" className="relative">
      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-5xl items-center px-4 py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-center md:gap-14">
          <aside className="animate-fade-up">
            <div className="flex flex-col gap-4">
              <div className="w-fit rounded-full bg-white/5 p-2 ring-1 ring-white/10">
                <img
                  src={profileSrc}
                  alt="Gam Aung profile"
                  width="168"
                  height="168"
                  className="h-28 w-28 rounded-full object-cover object-[50%_20%] ring-1 ring-white/10 sm:h-32 sm:w-32"
                  loading="eager"
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-300">Hi, I’m</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Gam Aung
                </h1>
                <p className="text-base text-slate-300 sm:text-lg">
                  <span className="font-medium text-slate-100">
                    Software Engineering Student | Machine Learning
                  </span>
                </p>
                <p className="max-w-sm text-sm text-slate-300">
                  Building practical systems with clean architecture, DevOps practices, and real-world impact.
                </p>
              </div>
            </div>
          </aside>

          <div className="animate-fade-up space-y-4 text-slate-300 [animation-delay:120ms]">
            <p className="max-w-2xl leading-relaxed">
              I am a Software Engineering student at Metropolia University of Applied Sciences, Finland, specializing in Machine
              Learning. I have hands-on experience in full-stack development, DevOps, and system design, with a focus on building
              practical and scalable applications.
            </p>

            <p className="max-w-2xl leading-relaxed">
              My work includes developing CI/CD pipelines using Jenkins and Docker, integrating real-time APIs, and designing
              structured systems using clean architecture principles. I enjoy solving real-world problems through efficient and
              maintainable software solutions.
            </p>

            <p className="max-w-2xl leading-relaxed">
              I am particularly interested in building scalable systems and continuously improving my technical skills. My goal is
              to grow into an engineer who can design and deliver reliable, high-quality software in real-world environments.
            </p>

            <div className="pt-2">
              <div className="flex flex-col gap-3 sm:flex-row">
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
              <div className="mt-4 text-xs text-slate-400">Based in Finland • Open to internships</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
