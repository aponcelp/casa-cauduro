"use client";

import { useEffect, useState } from "react";

type Item = { t: string; src: string; c?: string };

export function LightboxGallery({
  items,
  columns,
  aspect,
}: {
  items: Item[];
  columns?: number;
  aspect?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    if (index == null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight")
        setIndex((i) => (i == null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setIndex((i) =>
          i == null ? i : (i - 1 + items.length) % items.length,
        );
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length]);

  const style =
    columns != null
      ? ({
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        } as React.CSSProperties)
      : undefined;

  return (
    <>
      <div className="cd-gal" style={style}>
        {items.map((g, i) => (
          <figure key={`${g.src}-${i}`} className="cd-it">
            <button
              type="button"
              className="cd-img"
              style={
                aspect
                  ? { aspectRatio: aspect, border: "none", padding: 0, cursor: "pointer", width: "100%", background: "transparent" }
                  : { border: "none", padding: 0, cursor: "pointer", width: "100%", background: "transparent" }
              }
              onClick={() => setIndex(i)}
              aria-label={g.t}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.t} loading="lazy" />
            </button>
            <figcaption>{g.c ?? g.t}</figcaption>
          </figure>
        ))}
      </div>
      {index != null ? (
        <div
          className="brand-lb"
          role="dialog"
          aria-modal="true"
          onClick={() => setIndex(null)}
        >
          <button
            type="button"
            className="x"
            onClick={() => setIndex(null)}
            aria-label="Close"
          >
            ×
          </button>
          <button
            type="button"
            className="prev"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) =>
                i == null ? i : (i - 1 + items.length) % items.length,
              );
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={items[index].src}
            alt={items[index].t}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="next"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i == null ? i : (i + 1) % items.length));
            }}
            aria-label="Next"
          >
            ›
          </button>
          <p className="cap" onClick={(e) => e.stopPropagation()}>
            {items[index].t} · {index + 1} / {items.length}
          </p>
        </div>
      ) : null}
    </>
  );
}
