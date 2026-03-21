import TechBadge from './TechBadge.jsx';
import { GitHubIcon, PlayIcon } from './icons.jsx';
import { useEffect, useRef, useState } from 'react';

export default function ProjectCard({
  title,
  description,
  tech,
  onOpen,
  githubUrl,
  openButtonRef,
  demoVideoSrc,
  demoImageSrc,
  demoImageAlt,
  demoLabel = 'Demo of project',
}) {
  const previewVideoRef = useRef(null);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    setPreviewError(false);
  }, [demoVideoSrc, demoImageSrc]);

  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video) return;
    if (!demoVideoSrc) return;

    let cancelled = false;

    const showFirstFrame = () => {
      try {
        // Nudge time so the first frame paints on some browsers.
        if (video.currentTime === 0) video.currentTime = 0.05;
      } catch {
        // ignore
      }
    };

    const primeFirstFrame = async () => {
      // iOS Safari often won't render a frame until playback starts.
      // We keep it muted and immediately pause to avoid visible autoplay.
      try {
        showFirstFrame();
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          await playPromise;
        }
        if (cancelled) return;
        video.pause();
        showFirstFrame();
      } catch {
        // ignore
      }
    };

    const onLoadedData = () => {
      showFirstFrame();
      void primeFirstFrame();
    };

    video.addEventListener('loadedmetadata', showFirstFrame);
    video.addEventListener('loadeddata', onLoadedData);

    // Kick off loading so we have enough data to paint a frame.
    try {
      video.load();
    } catch {
      // ignore
    }

    void primeFirstFrame();
    return () => {
      cancelled = true;
      video.removeEventListener('loadedmetadata', showFirstFrame);
      video.removeEventListener('loadeddata', onLoadedData);
    };
  }, [demoVideoSrc]);

  return (
    <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-sm transition hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.05] hover:shadow-md motion-reduce:hover:translate-y-0">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="min-h-[44px] text-base font-semibold text-white">{title}</h3>
          <p className="mt-2 min-h-[64px] text-sm leading-relaxed text-slate-300">{description}</p>
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
          aria-label="Open GitHub repository"
        >
          <GitHubIcon className="h-4 w-4" />
          GitHub
        </a>
      </div>

      {(demoVideoSrc || demoImageSrc) && (
        <button
          type="button"
          onClick={onOpen}
          className="mt-5 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left shadow-sm transition hover:bg-white/[0.05]"
          aria-label={`${demoLabel} - open details`}
        >
          <div className="px-4 pt-4 text-xs font-medium text-slate-300">
            {demoLabel}
          </div>
          <div className="relative mt-3 aspect-video">
            {!previewError ? (
              demoVideoSrc ? (
                <video
                  ref={previewVideoRef}
                  className="h-full w-full object-cover"
                  src={demoVideoSrc}
                  muted
                  playsInline
                  preload="auto"
                  onError={() => setPreviewError(true)}
                />
              ) : (
                <img
                  className="h-full w-full object-cover"
                  src={demoImageSrc}
                  alt={demoImageAlt || demoLabel}
                  loading="lazy"
                  onError={() => setPreviewError(true)}
                />
              )
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-slate-900 to-slate-800" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/15"
            >
              <div className="grid place-items-center gap-2">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur">
                  <PlayIcon className="h-6 w-6 translate-x-[1px]" />
                </span>
                {previewError && (
                  <span className="text-[11px] font-medium text-slate-200/90">
                    Preview
                  </span>
                )}
              </div>
            </div>
          </div>
        </button>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t) => (
          <TechBadge key={t}>{t}</TechBadge>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <button
          ref={openButtonRef}
          type="button"
          onClick={onOpen}
          className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
        >
          View details
        </button>
      </div>
    </div>
  );
}
