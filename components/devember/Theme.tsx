"use client";

const KEY = "devember-tema";
const COLORS = { light: "#f4f1ea", dark: "#191918" };

// Körs medan HTML:en läses in, före första bilden, så att sidan aldrig blinkar till i fel tema.
// Sparat val går först, annars gäller datorns eller telefonens inställning.
const script = `{let t;try{t=localStorage.getItem("${KEY}")}catch{}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";
document.currentScript.parentElement.dataset.theme=t;
document.querySelector('meta[name="theme-color"]')?.setAttribute("content",t==="light"?"${COLORS.light}":"${COLORS.dark}")}`;

export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}

export function ThemeToggle() {
  const toggle = () => {
    const root = document.querySelector<HTMLElement>(".dl-root");
    if (!root) return;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[next]);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Privat läge: valet gäller tills sidan laddas om.
    }
  };

  return (
    <button className="dv-iconbtn sp-theme" type="button" aria-label="Byt mellan ljust och mörkt tema" onClick={toggle}>
      <svg className="dv-icon dv-icon--sm sp-theme__sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </svg>
      <svg className="dv-icon dv-icon--sm sp-theme__moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
