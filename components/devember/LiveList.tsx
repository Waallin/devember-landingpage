"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

// Punkterna (eller stegen) styr illustrationen bredvid. Komponenten sätter bara attribut på sektionen, CSS gör resten:
//   data-play  "live" medan pekaren är i listan, annars "rest" (illustrationens slutläge)
//   data-at    punkten man pekar på
//   data-done  alla punkter man har pekat på sedan man kom in i listan
//   data-left  hur många som är kvar
export function LiveList({ items, className, ordered = false }: { items: ReactNode[]; className: string; ordered?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const List = ordered ? "ol" : "ul";
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = useRef(new Set<number>());

  useEffect(() => () => clearTimeout(timer.current), []);

  // En kort fördröjning, så att inget händer när musen bara passerar.
  const later = (run: (section: HTMLElement) => void, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const section = ref.current?.closest<HTMLElement>(".sp-q");
      if (section) run(section);
    }, delay);
  };

  const enter = (event: PointerEvent, index: number) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    later((section) => {
      if (section.dataset.play !== "live") {
        done.current.clear();
        // Börja från slutläget, så att övergångarna har något att utgå från.
        section.dataset.play = "rest";
        section.getBoundingClientRect();
      }
      done.current.add(index);
      section.dataset.at = String(index);
      section.dataset.done = [...done.current].join(" ");
      section.dataset.left = String(items.length - done.current.size);
      section.dataset.play = "live";
    }, 80);
  };

  const leave = () =>
    later((section) => {
      if (section.dataset.play !== "live") return;
      section.dataset.play = "rest";
      delete section.dataset.at;
    }, 250);

  return (
    <List
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={`sp-live ${className}`}
      onPointerLeave={leave}
    >
      {items.map((item, index) => (
        <li key={index} onPointerEnter={(event) => enter(event, index)}>
          {item}
        </li>
      ))}
    </List>
  );
}
