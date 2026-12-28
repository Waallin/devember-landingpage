import { headlineTest } from "@/lib/matning";

// Lottar rubrik innan sidan visas, så att den aldrig byts framför ögonen. Inget sparas: varje sidvisning lottas för sig.
export function HeadlineTestScript() {
  if (!headlineTest.b) return null;
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: `document.currentScript.parentElement.dataset.version=Math.random()<.5?"a":"b"` }}
    />
  );
}
