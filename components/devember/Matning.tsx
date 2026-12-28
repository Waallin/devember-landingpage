"use client";

import { useEffect } from "react";
import { headlineTest } from "@/lib/matning";

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// Mäter startsidan utan kakor: inget sparas hos besökaren (cookieless_mode), inga inspelningar
// och inga händelser per klick förutom dem nedan. Värmekartan visar var folk klickar. Utan nyckel, till exempel lokalt, laddas ingenting.
// Kräver att "Enable cookieless tracking" är på i PostHog-projektet, annars kastas allt.
async function start() {
  const [{ default: posthog }, { AnalyticsExtensions }] = await Promise.all([
    import("posthog-js/dist/module.slim"),
    import("posthog-js/dist/extension-bundles"),
  ]);
  const version = document.querySelector<HTMLElement>(".sp-root")?.dataset.version;
  posthog.init(KEY as string, {
    api_host: "https://eu.i.posthog.com",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    autocapture: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: true,
    extensionClasses: { heatmaps: AnalyticsExtensions.heatmaps },
    capture_performance: false,
    capture_exceptions: false,
    capture_pageview: true,
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    // Under ett rubriktest märks allt med versionen, så att A och B går att jämföra.
    before_send: (event) => {
      if (event && version) Object.assign(event.properties, { test: headlineTest.name, version });
      return event;
    },
  });
  return posthog;
}

export function Matning() {
  useEffect(() => {
    if (!KEY) return;
    let library: ReturnType<typeof start> | undefined;
    // Blockeras biblioteket ska sidan fungera precis som vanligt.
    const load = () => (library ??= start());
    const track = (event: string, props: Record<string, string>) => {
      load().then((posthog) => posthog.capture(event, props), () => {});
    };
    load().catch(() => {});

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const place = link.closest("section, footer, header")?.id || (link.closest("header") ? "topp" : "okänd");
      const text = link.dataset.namn ?? link.textContent?.replace("→", "").trim() ?? "";
      if (link.protocol === "mailto:") track("kontakt_klick", { plats: place, text });
      else if (link.hash && link.pathname === window.location.pathname) track("hopp_klick", { plats: place, till: link.hash.slice(1) });
      else if (link.host !== window.location.host) track("utlänk_klick", { plats: place, till: link.host });
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          seen.unobserve(entry.target);
          const section = entry.target.closest("section");
          if (section?.id) track("del_sedd", { del: section.id });
        }
      },
      { threshold: 1 },
    );
    for (const heading of document.querySelectorAll("main section[id] :is(h1, h2)")) seen.observe(heading);

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      seen.disconnect();
    };
  }, []);

  return null;
}
