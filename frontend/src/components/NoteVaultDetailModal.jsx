import { useEffect, useMemo, useRef } from 'react';
import TechBadge from './TechBadge.jsx';
import ImageGallery from './ImageGallery.jsx';
import { CloseIcon, GitHubIcon } from './icons.jsx';

const TECHNOLOGIES = [
  'Java',
  'JavaFX',
  'JPA (Hibernate)',
  'MariaDB',
  'Docker',
  'Jenkins',
  'JUnit',
  'JaCoCo',
  'Maven',
];

export default function NoteVaultDetailModal({ isOpen, onClose, initialFocusRef }) {
  const closeBtnRef = useRef(null);

  const titleId = useMemo(() => 'notevault-title', []);
  const descId = useMemo(() => 'notevault-desc', []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      initialFocusRef?.current?.focus?.();
    };
  }, [isOpen, onClose, initialFocusRef]);

  if (!isOpen) return null;

  const githubUrl = 'https://github.com/SandipFromPokhara/software-engineering-project';
  const screenshotBase = import.meta.env.BASE_URL;
  const screenshots = [
    {
      src: `${screenshotBase}NoteVault.png`,
      alt: 'NoteVault project preview',
      caption: 'Preview',
    },
    {
      src: `${screenshotBase}dashboard.png`,
      alt: 'NoteVault dashboard view',
      caption: 'Dashboard',
    },
    {
      src: `${screenshotBase}notebook_management.png`,
      alt: 'Manage notebooks screen',
      caption: 'Manage Notebooks',
    },
    {
      src: `${screenshotBase}notePage.png`,
      alt: 'Note page view',
      caption: 'Note Page',
    },
    {
      src: `${screenshotBase}ER_Diagram.png`,
      alt: 'Database ER diagram',
      caption: 'Database ERD',
    },
    {
      src: `${screenshotBase}Relational_Schema.png`,
      alt: 'Database schema diagram',
      caption: 'Database Schema',
    },
  ];

  return (
    <div role="presentation" className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm">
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
              <div className="flex flex-wrap items-center gap-2">
                <h2 id={titleId} className="text-lg font-semibold text-white">
                  NoteVault – DevOps-Driven Note Management System
                </h2>
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10">
                  Ongoing
                </span>
              </div>
              <p id={descId} className="mt-1 text-sm text-slate-300">
                A Java-based desktop application for hierarchical note management, with strong focus on DevOps practices such as
                CI/CD, testing, and containerization.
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
                  NoteVault is a JavaFX desktop application designed for managing hierarchical notes with secure authentication and
                  responsive user interaction. The main focus of this project is applying real-world DevOps practices, including
                  CI/CD automation, testing strategies, and containerized deployment.
                </p>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">Key features</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>Hierarchical notebook and note management</li>
                  <li>Secure authentication using BCrypt</li>
                  <li>Responsive JavaFX UI with background threading</li>
                  <li>Automated CI/CD pipeline using Jenkins</li>
                  <li>Containerization using Docker</li>
                  <li>Persistent data management with MariaDB</li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">My contribution</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>Worked across both frontend and backend </li>
                  <li>Focused on building a scalable, maintainable application structure using OOP and design patterns</li>
                  <li>Supported CI/CD setup and automation using Jenkins</li>
                  <li>Contributed to testing using JUnit and coverage tooling (JaCoCo)</li>
                  <li>Helped containerize the system using Docker</li>
                  <li>Served as Scrum Master for Sprint 4 (planning, coordination, and sprint delivery)</li>
                  <li>Collaborated using Git with feature branches and pull requests</li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">Status</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>This project is currently ongoing</li>
                  <li>Focus is on improving DevOps pipeline, testing, and system reliability</li>
                  <li>
                    Note: the repository is currently private. It will be made public once the project is finished.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-white">Screenshots</h3>
                <p className="mt-2 text-xs text-slate-400">
                  Demo video is not available for this ongoing project. Screenshots are shown below.
                </p>
                <div className="mt-4">
                  <ImageGallery images={screenshots} enablePreview />
                </div>
              </section>
            </div>

            <aside className="space-y-6">
              <section>
                <h3 className="text-sm font-semibold text-white">Technologies</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TECHNOLOGIES.map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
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
