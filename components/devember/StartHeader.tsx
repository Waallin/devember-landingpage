"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import logo from "@/app/icon.png";
import { CONTACT_MAILTO, sections } from "@/lib/startsida";
import { ThemeToggle } from "./Theme";

const nav = sections.map((section) => ({ label: section.nav ?? section.label, href: `#${section.id}` }));

export function StartHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="dv-header" data-open={open ? "" : undefined}>
      <div className="dv-container dv-header__inner">
        <a className="dv-logo" href="#top" aria-label="Devember, till toppen" onClick={close}>
          <Image src={logo} alt="" width={31} height={28} priority />
          <span className="dv-wordmark" translate="no">
            Devember
          </span>
        </a>
        <div className="sp-header__right">
          <button
            ref={buttonRef}
            className="dv-iconbtn dv-menubtn"
            type="button"
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            aria-expanded={open}
            aria-controls="huvudmeny"
            onClick={() => setOpen((value) => !value)}
          >
            <svg className="dv-icon dv-icon--sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
          <nav id="huvudmeny" aria-label="Huvudmeny">
            <ul className="dv-nav">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={close}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <a className="dv-btn dv-btn--sm sp-header__cta" href={CONTACT_MAILTO}>
            Hör av dig
          </a>
        </div>
      </div>
    </header>
  );
}
