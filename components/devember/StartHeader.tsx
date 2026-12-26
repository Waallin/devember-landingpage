"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "@/app/icon.png";
import { CONTACT_MAILTO, hero } from "@/lib/startsida";
import { ThemeToggle } from "./Theme";

// Toppraden är genomskinlig över första skärmen och får bakgrund först när man scrollar.
// Knappen är diskret tills den orange knappen i första skärmen är borta, så det finns bara en i taget.
export function StartHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const actions = document.querySelector(".sp-hero .sp-actions");
    if (!actions) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(actions);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="dv-header sp-header"
      data-scrolled={scrolled ? "" : undefined}
      data-past={past ? "" : undefined}
    >
      <div className="dv-container dv-header__inner">
        <a className="dv-logo" href="#top" aria-label="Devember, till toppen">
          <Image src={logo} alt="" width={31} height={28} priority />
          <span className="dv-wordmark" translate="no">
            Devember
          </span>
        </a>
        <div className="sp-header__right">
          <a className="sp-header__cta" href={CONTACT_MAILTO}>
            {hero.cta}
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
