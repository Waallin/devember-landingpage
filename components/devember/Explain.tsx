"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

// Slår på läget där sidan visar varför den ser ut som den gör.
// Anteckningarna finns i HTML:en men döljs tills läget är på.
export function Explain({ label, labelOn }: { label: string; labelOn: string }) {
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState<{ n: string; text: string } | null>(null);

  const toggle = (next: boolean) => {
    setOn(next);
    setOpen(null);
  };

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".dl-root");
    if (!root) return;
    if (on) root.dataset.explain = "";
    else delete root.dataset.explain;
  }, [on]);

  useEffect(() => {
    if (!on) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOn(false);
        setOpen(null);
      }
    };
    // På små skärmar visas bara siffrorna. Ett tryck läser upp lappen i raden längst ned.
    const onClick = (e: MouseEvent) => {
      const dot = (e.target as Element).closest<HTMLElement>("[data-note]");
      if (!dot) return;
      const n = dot.dataset.note ?? "";
      const text = dot.parentElement?.querySelector("[data-note-text]")?.textContent ?? "";
      setOpen((current) => (current?.n === n ? null : { n, text }));
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [on]);

  useEffect(() => {
    for (const dot of document.querySelectorAll<HTMLElement>("[data-note]")) {
      dot.setAttribute("aria-pressed", String(dot.dataset.note === open?.n));
    }
  }, [open]);

  return (
    <>
      <button type="button" className="sp-explain" aria-pressed={on} onClick={() => toggle(!on)}>
        <span className="sp-explain__dot" aria-hidden="true" />
        {on ? labelOn : label}
      </button>
      {on && typeof document !== "undefined" && document.querySelector(".dl-root") ? createPortal(
        <div className="sp-explain-bar" role="status" data-open={open ? "" : undefined}>
          <span>{open ? open.text : "Så här är sidan byggd för att sälja."}</span>
          <button type="button" className="dv-btn dv-btn--sm" onClick={() => toggle(false)}>
            Dölj
          </button>
        </div>,
        document.querySelector(".dl-root") as Element,
      ) : null}
    </>
  );
}

// Anteckningen ligger i ett ankare utan höjd, så den svävar ovanpå innehållet utan att flytta något.
export function Note({ n, pos = "down", children }: { n: number; pos?: "up" | "down" | "side"; children: ReactNode }) {
  return (
    <div className="sp-note-at">
      <button type="button" className="sp-note-dot" data-note={n} aria-label={`Visa anteckning ${n}`} aria-pressed="false">
        {n}
      </button>
      <p className={`sp-note sp-note--${pos}`}>
        <span className="sp-note__n" aria-hidden="true">
          {n}
        </span>
        <span data-note-text="">{children}</span>
      </p>
    </div>
  );
}
