import { useMemo, useState } from 'react';
import { CloseIcon } from './icons.jsx';

export default function ImageGallery({ images, enablePreview = true }) {
  const [openIndex, setOpenIndex] = useState(-1);
  const [failed, setFailed] = useState(() => new Set());

  const active = useMemo(() => {
    if (openIndex < 0) return null;
    return images?.[openIndex] ?? null;
  }, [openIndex, images]);

  function markFailed(src) {
    setFailed((prev) => {
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  }

  function close() {
    setOpenIndex(-1);
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, idx) => {
          const isFailed = failed.has(img.src);

          return (
            <button
              key={img.src}
              type="button"
              onClick={() => (enablePreview ? setOpenIndex(idx) : undefined)}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left shadow-sm transition hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
              aria-label={img.caption ? `Open screenshot: ${img.caption}` : 'Open screenshot'}
              disabled={!enablePreview}
            >
              <div className="relative aspect-[4/3]">
                {!isFailed ? (
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    onError={() => markFailed(img.src)}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-slate-900 to-slate-800" />
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
                  <div className="text-[11px] font-medium text-slate-200">{img.caption}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {enablePreview && active && (
        <div role="presentation" className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm" onMouseDown={close}>
          <div className="mx-auto flex h-full max-w-5xl items-center px-4 py-6">
            <div
              role="dialog"
              aria-modal="true"
              className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-xl"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
                <div className="text-sm font-medium text-slate-200">{active.caption}</div>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex items-center justify-center rounded-xl bg-white/5 p-2 text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
                  aria-label="Close preview"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="bg-black/20 p-3">
                <img
                  src={active.src}
                  alt={active.alt}
                  className="h-auto w-full rounded-xl border border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
