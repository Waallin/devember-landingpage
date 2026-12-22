import type { Metadata, Viewport } from "next";
import { Startsida } from "@/components/devember/Startsida";
import { ThemeScript } from "@/components/devember/Theme";
import { meta } from "@/lib/startsida";
import "./devember.css";
import "./startsida.css";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: { title: meta.title, description: meta.description, locale: "sv_SE", type: "website" },
};

export const viewport: Viewport = { themeColor: "#191918" };

export default function Home() {
  return (
    <div className="dl-root sp-root" lang="sv" suppressHydrationWarning>
      <ThemeScript />
      <Startsida />
    </div>
  );
}
