"use client";

import { useCallback, useEffect, useState } from "react";
import { WORKS } from "@/lib/works";

export default function WorkGallery() {
  const [open, setOpen] = useState(null);
  const count = WORKS.length;

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(() => setOpen((v) => (v === null ? v : (v - 1 + count) % count)), [count]);
  const next = useCallback(() => setOpen((v) => (v === null ? v : (v + 1) % count)), [count]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, next, prev]);

  const current = open === null ? null : WORKS[open];

  return (
    <>
      <div className="work-grid" id="workGrid">
        {WORKS.map((w, i) => (
          <figure
            key={w.image}
            className="work reveal"
            style={{ "--d": `${(i % 3) * 0.1}s` }}
            tabIndex={0}
            role="button"
            aria-label={`Open ${w.title}`}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(i);
              }
            }}
          >
            <img loading="lazy" src={w.image} alt={w.title} />
            <figcaption className="cap">
              <div>
                <strong>{w.title}</strong>
                <span>{w.desc}</span>
              </div>
              <span className="zoom">
                <svg viewBox="0 0 24 24"><use href="#i-expand" /></svg>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div
        id="lightbox"
        className={open !== null ? "open" : undefined}
        role="dialog"
        aria-modal="true"
        aria-label="Project viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button className="lb-btn" id="lbClose" aria-label="Close" onClick={close}>
          <svg><use href="#i-close" /></svg>
        </button>
        <button
          className="lb-btn"
          id="lbPrev"
          aria-label="Previous project"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
        >
          <svg><use href="#i-left" /></svg>
        </button>
        {current && <img id="lbImg" src={current.image} alt={current.title} />}
        <button
          className="lb-btn"
          id="lbNext"
          aria-label="Next project"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
        >
          <svg><use href="#i-right" /></svg>
        </button>
        {current && (
          <div className="cap" id="lbCap">
            {`${current.title} — ${current.desc}  (${open + 1} / ${count})`}
          </div>
        )}
      </div>
    </>
  );
}
