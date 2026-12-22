"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

// Sätter data-armed när JS körs och data-inview när ytan syns.
// Utan JS (eller med reducerad rörelse) visas sluttillståndet direkt.
// Pekarens läge sparas som --mx/--my, så att ljuset i startsida.css kan följa med.
const followPointer = (event: PointerEvent<HTMLDivElement>) => {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
};

export function InView({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.inview = "";
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} role={label ? "img" : undefined} aria-label={label} onPointerMove={followPointer}>
      {children}
    </div>
  );
}
