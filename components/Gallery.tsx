"use client";

import { useCallback, useEffect, useState } from "react";

type Item = { img: string; caption: string };

// Grille de photos + agrandissement au clic (flèches du clavier, Échap pour fermer).
export default function Gallery({ items }: { items: Item[] }) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, prev, next]);

  const current = index === null ? null : items[index];

  return (
    <>
      <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {items.map((r, i) => (
          <button
            key={r.img}
            type="button"
            onClick={() => setIndex(i)}
            className="group text-left bg-white rounded-xl shadow-md overflow-hidden transition hover:shadow-lg"
            aria-label={`Agrandir : ${r.caption}`}
          >
            <div className="overflow-hidden">
              <img
                src={r.img}
                alt={r.caption}
                loading="lazy"
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-600">{r.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <figure className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={current.img} alt={current.caption} className="mx-auto max-h-[80vh] w-auto rounded-lg" />
            <figcaption className="mt-3 text-center text-white">
              {current.caption}
              <span className="ml-2 text-white/60 text-sm">
                {index! + 1} / {items.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            autoFocus
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Photo précédente"
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Photo suivante"
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
