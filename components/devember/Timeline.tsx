"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Step = { when: string; title: string; text: string };

// Linjen fylls när man scrollar genom tidslinjen, och varje steg tänds när fyllningen når det.
// Utan JS eller med reducerad rörelse visas allt ifyllt.
export function Timeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    list.dataset.armed = "";
    const items = Array.from(list.querySelectorAll("li"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const anchor = window.innerHeight * 0.62;
      const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
      list.style.setProperty("--p", progress.toFixed(4));
      const reached = progress * rect.height;
      for (const item of items) {
        item.toggleAttribute("data-on", item.offsetTop + 12 <= reached);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="sp-timeline" ref={ref}>
      <span className="sp-timeline__track" aria-hidden="true" />
      <span className="sp-timeline__fill" aria-hidden="true" />
      <span className="sp-timeline__tip" aria-hidden="true" />
      <ol>
        {steps.map((step, i) => (
          <li key={step.title} style={{ "--i": i } as CSSProperties}>
            <p className="sp-timeline__when">{step.when}</p>
            <h3 className="sp-timeline__title">{step.title}</h3>
            <p className="sp-timeline__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
