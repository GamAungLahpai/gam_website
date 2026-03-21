import { useEffect, useMemo, useRef, useState } from "react";
import TechBadge from "./TechBadge.jsx";
import { CloseIcon, GitHubIcon, PlayIcon } from "./icons.jsx";

const TECHNOLOGIES = [
  "Java",
  "JavaFX",
  "MVC Architecture",
  "JPA (Hibernate)",
  "MariaDB",
  "JUnit5",
  "Maven",
];

export default function ProjectDetailModal({
  isOpen,
  onClose,
  initialFocusRef,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const titleId = useMemo(() => "visa-sim-title", []);
  const descId = useMemo(() => "visa-sim-desc", []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      initialFocusRef?.current?.focus?.();
    };
  }, [isOpen, onClose, initialFocusRef]);

  useEffect(() => {
    if (!isOpen) {
      setIsVideoPlaying(false);
      setVideoError(false);
      if (videoRef.current) videoRef.current.currentTime = 0;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const githubUrl =
    "https://github.com/GamAungLahpai/migri_visa_process_simulator";
  const videoSrc = `${import.meta.env.BASE_URL}VisaSimulator.mp4`;

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-full max-w-5xl items-end px-4 py-6 sm:items-center">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          className="max-h-full w-full overflow-auto rounded-2xl border border-white/10 bg-slate-950 shadow-xl"
        >
          <div className="flex items-start justify-between gap-6 border-b border-white/10 px-5 py-4">
            <div>
              <h2 id={titleId} className="text-lg font-semibold text-white">
                Visa Application Process Simulator
              </h2>
              <p id={descId} className="mt-1 text-sm text-slate-300">
                A simulation system designed to model Finnish immigration visa
                processing workflows. It analyzes application flow, identifies
                delays, and evaluates overall system efficiency through
                realistic process modeling.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl bg-white/5 p-2 text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
                aria-label="Close"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid gap-6 px-5 py-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <section>
                <h3 className="text-sm font-semibold text-white">Overview</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  This project models real-world immigration visa processing in
                  Finland, simulating how applications move through multiple
                  service stages. It provides insights into waiting times,
                  system performance, and resource utilization, helping identify
                  bottlenecks and opportunities for efficiency improvement.
                </p>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">
                  Key features
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>
                    Simulated multi-stage visa processing workflows to reflect
                    real-world systems
                  </li>
                  <li>
                    Analyzed queue behavior, processing times, and resource
                    utilization
                  </li>
                  <li>
                    Generated real-time system metrics for performance
                    evaluation
                  </li>
                  <li>Visualized workflow and system states using JavaFX</li>
                  <li>
                    Persisted simulation data using JPA (Hibernate) and MariaDB
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">
                  My contribution
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>Developed core simulation logic using object-oriented programming principles</li>
                  <li>Implemented structured architecture using MVC design pattern</li>
                  <li>Contributed unit tests using JUnit5 to ensure system reliability</li>
                  <li>Collaborated using Git with feature branches and pull requests</li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">
                  Learning & challenges
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>
                    Applied discrete-event simulation concepts in practice
                  </li>
                  <li>Strengthened system design and architecture thinking</li>
                  <li>Learned persistence workflows using JPA ORM</li>
                  <li>Improved teamwork within an Agile workflow</li>
                </ul>
              </section>
            </div>

            <aside className="space-y-6">
              <section>
                <h3 className="text-sm font-semibold text-white">
                  Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TECHNOLOGIES.map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">Demo video</h3>
                <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-sm">
                  <div className="relative aspect-video">
                    <video
                      ref={videoRef}
                      className="h-full w-full object-cover"
                      src={videoSrc}
                      controls
                      playsInline
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      onEnded={() => setIsVideoPlaying(false)}
                      onError={() => setVideoError(true)}
                    />

                    {!videoError && !isVideoPlaying && (
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="absolute inset-0 grid place-items-center bg-black/30 transition hover:bg-black/20"
                        aria-label="Play demo video"
                      >
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur">
                          <PlayIcon className="h-7 w-7 translate-x-[1px]" />
                        </span>
                      </button>
                    )}

                    {videoError && (
                      <div className="absolute inset-0 grid place-items-center bg-black/40 px-4 text-center">
                        <p className="text-sm text-slate-200">
                          Video failed to load. Make sure the file is named{" "}
                          <span className="font-semibold">
                            VisaSimulator.mp4
                          </span>{" "}
                          and is placed in{" "}
                          <span className="font-semibold">
                            frontend/public/
                          </span>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            </aside>
          </div>

          <div className="border-t border-white/10 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/15"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
