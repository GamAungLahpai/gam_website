import { useEffect, useMemo, useRef, useState } from "react";
import TechBadge from "./TechBadge.jsx";
import { CloseIcon, GitHubIcon, PlayIcon } from "./icons.jsx";

const TECHNOLOGIES = [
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
];

export default function UrbanGoDetailModal({
  isOpen,
  onClose,
  initialFocusRef,
}) {
  const closeBtnRef = useRef(null);
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const titleId = useMemo(() => "urbango-title", []);
  const descId = useMemo(() => "urbango-desc", []);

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

  const githubUrl = "https://github.com/SandipFromPokhara/urban-go";
  const videoSrc = `${import.meta.env.BASE_URL}UrbanGo.mp4`;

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
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          className="max-h-full w-full overflow-auto rounded-2xl border border-white/10 bg-slate-950 shadow-xl"
        >
          <div className="flex items-start justify-between gap-6 border-b border-white/10 px-5 py-4">
            <div>
              <h2 id={titleId} className="text-lg font-semibold text-white">
                UrbanGo – City Events & Transport Companion
              </h2>
              <p id={descId} className="mt-1 text-sm text-slate-300">
                A full-stack web application that enables users to discover
                local events and plan public transport routes using real-time
                data and AI-powered recommendations.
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
                  UrbanGo is a full-stack web application that integrates event
                  discovery with real-time public transport data across
                  Finland’s capital region. It combines multiple external APIs
                  and AI-powered features to deliver personalized
                  recommendations and efficient route planning.
                </p>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">
                  Key features
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>
                    Event discovery with filtering and search functionality
                  </li>
                  <li>
                    Real-time public transport route planning using HSL API
                  </li>
                  <li>AI-powered event recommendations using Gemini API</li>
                  <li>User authentication and session management using JWT</li>
                  <li>
                    Integration with multiple external APIs (events, transport,
                    weather)
                  </li>
                  <li>Responsive UI built with React and Tailwind CSS</li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">
                  My contribution
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>
                    Worked as a full-stack developer across frontend and backend
                    components
                  </li>
                  <li>Built responsive UI using React and Tailwind CSS</li>
                  <li>Integrated external APIs and managed data flow</li>
                  <li>Participated in system design and feature development</li>
                  <li>
                    Collaborated using Agile methodology and GitHub workflows
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">
                  Learning & challenges
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>
                    Gained experience building a full-stack MERN-style
                    application
                  </li>
                  <li>
                    Learned to integrate multiple external APIs into a unified
                    system
                  </li>
                  <li>Improved understanding of authentication using JWT</li>
                  <li>
                    Strengthened skills in scalable system design and modular
                    architecture
                  </li>
                  <li>
                    Enhanced teamwork through Agile development and sprint-based
                    workflow
                  </li>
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
                          Demo video is not available yet.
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
